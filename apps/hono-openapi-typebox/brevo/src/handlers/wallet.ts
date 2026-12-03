import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorModelSchema,
  WalletPassInstallUrlSchema,
  WalletPassRedeemRequestSchema,
  WalletPassRedeemResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const walletHandler = new Hono()
  .get(
    '/wallet/passes/:passId/installUrl/:contactId',
    describeRoute({
      description:
        "Generate a wallet installation URL for a specific contact. The returned URL points to the pass installation page and encodes the pass, contact and organization identifiers as an encrypted token, so it can be shared with the contact (email, SMS, QR code, ...) to add the pass to their Apple Wallet or Google Wallet.\n\nBy default, the `{contactId}` path segment is the numeric Brevo contact ID. To generate an installation URL from a contact's `EXT_ID` attribute (typically an identifier from your own CRM or database) instead, set the `byExtId` query parameter to `true` — the `{contactId}` path segment is then interpreted as the URL-encoded value of the contact's `EXT_ID` attribute. `EXT_ID` is expected to be unique per account; if more than one contact in the account carries the same `EXT_ID`, the request is rejected with `409`.",
      operationId: 'getWalletPassInstallUrl',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletPassInstallUrlSchema)),
            },
          },
          description: 'Installation URL generated successfully.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Invalid path parameters. Returned when `passId` is not a well-formed UUID, when `contactId` is missing, when `byExtId` is absent/`false` and `contactId` is not a positive integer, or when `byExtId=true` and the provided `EXT_ID` value is empty after trimming.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'The pass does not belong to the authenticated account.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Not found. Returned when the pass does not exist, or when `byExtId=true` and no contact in the authenticated account has an `EXT_ID` attribute matching the provided value.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Ambiguous `EXT_ID`. Returned only when `byExtId=true` and more than one contact in the authenticated account shares the provided `EXT_ID`. Ensure `EXT_ID` values are unique per account before retrying.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Wallet is not enabled for this account. The response `code` is `WALLET_NOT_ENABLED`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Internal error occurred. Includes transient failures while resolving the contact by `EXT_ID`; the request can be retried.',
        },
      },
      summary: 'Get a pass installation URL for a contact',
      tags: ['Wallet'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ passId: Type.String({ format: 'uuid' }), contactId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          byExtId: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/passes/:installationId/redeem',
    describeRoute({
      description:
        'Record that a wallet pass installation was scanned or redeemed. This issues a `wallet_pass_scanned` event that can trigger automations and update contact segments (for example to track store visits, event attendance or loyalty check-ins). The request body is optional; any details supplied (location, amount spent, event tag, custom data) are carried on the event.',
      operationId: 'redeemWalletPass',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WalletPassRedeemResponseSchema)),
            },
          },
          description: 'Redemption recorded successfully.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Malformed JSON request body.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'The installation does not belong to the authenticated account. The response `code` is `ORGANIZATION_MISMATCH`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'No installation matches `installationId`, including when the value is not a valid installation ID. The response `code` is `INSTALLATION_NOT_FOUND`.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description:
            'Wallet is not enabled for this account. The response `code` is `WALLET_NOT_ENABLED`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Redeem a wallet pass',
      tags: ['Wallet'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ installationId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(WalletPassRedeemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
