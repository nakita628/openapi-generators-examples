import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ObtainTokenRequestSchema,
  ObtainTokenResponseSchema,
  RenewTokenRequestSchema,
  RenewTokenResponseSchema,
  RevokeTokenRequestSchema,
  RevokeTokenResponseSchema,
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

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/clients/:client_id/access-token/renew',
    describeRoute({
      description:
        "`RenewToken` is deprecated. For information about refreshing OAuth access tokens, see\n[Migrate from Renew to Refresh OAuth Tokens](https://developer.squareup.com/docs/oauth-api/migrate-to-refresh-tokens).\n\n\nRenews an OAuth access token before it expires.\n\nOAuth access tokens besides your application's personal access token expire after __30 days__.\nYou can also renew expired tokens within __15 days__ of their expiration.\nYou cannot renew an access token that has been expired for more than 15 days.\nInstead, the associated user must re-complete the OAuth flow from the beginning.\n\n__Important:__ The `Authorization` header for this endpoint must have the\nfollowing format:\n\n```\nAuthorization: Client APPLICATION_SECRET\n```\n\nReplace `APPLICATION_SECRET` with the application secret on the Credentials\npage in the [developer dashboard](https://developer.squareup.com/apps).",
      operationId: 'RenewToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RenewTokenResponseSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2ClientSecret: [] }],
      summary: 'RenewToken',
      tags: ['OAuth'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client_id: Type.String() }))),
    validator('json', toStandardSchemaV1(RenewTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/revoke',
    describeRoute({
      description:
        'Revokes an access token generated with the OAuth flow.\n\nIf an account has more than one OAuth access token for your application, this\nendpoint revokes all of them, regardless of which token you specify. When an\nOAuth access token is revoked, all of the active subscriptions associated\nwith that OAuth token are canceled immediately.\n\n__Important:__ The `Authorization` header for this endpoint must have the\nfollowing format:\n\n```\nAuthorization: Client APPLICATION_SECRET\n```\n\nReplace `APPLICATION_SECRET` with the application secret on the OAuth\npage in the [developer dashboard](https://developer.squareup.com/apps).',
      operationId: 'RevokeToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RevokeTokenResponseSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2ClientSecret: [] }],
      summary: 'RevokeToken',
      tags: ['OAuth'],
    }),
    validator('json', toStandardSchemaV1(RevokeTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    describeRoute({
      description:
        'Returns an OAuth access token.\n\nThe endpoint supports distinct methods of obtaining OAuth access tokens.\nApplications specify a method by adding the `grant_type` parameter\nin the request and also provide relevant information.\n\n__Note:__ Regardless of the method application specified,\nthe endpoint always returns two items; an OAuth access token and\na refresh token in the response.\n\n__OAuth tokens should only live on secure servers. Application clients\nshould never interact directly with OAuth tokens__.',
      operationId: 'ObtainToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObtainTokenResponseSchema)) },
          },
          description: 'Success',
        },
      },
      security: [],
      summary: 'ObtainToken',
      tags: ['OAuth'],
    }),
    validator('json', toStandardSchemaV1(ObtainTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
