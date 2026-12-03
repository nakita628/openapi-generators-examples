import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AcmeTxtRecordSchema = Type.Object(
  {
    digest: Type.Optional(
      Type.String({
        description:
          'Holds the ACME challenge data put in the TXT record. This will be checked to be a valid TXT record data entry.',
      }),
    ),
    fqdn: Type.Optional(
      Type.String({
        description:
          'The domain/subdomain for the record. In a request, this MAY be Unicode or Punycode. In a response, this will be in Unicode. The fqdn MUST contain the root_domain field on the request.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when this record was last updated. This will be in UTC time.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'AcmeTxtRecord',
    description: 'The TXT record message that represents an ACME DNS-01 challenge.',
  },
)

export type AcmeTxtRecord = Static<typeof AcmeTxtRecordSchema>

export const AcmeChallengeSetSchema = Type.Object(
  {
    record: Type.Optional(
      Type.Array(AcmeTxtRecordSchema, {
        description:
          'The ACME challenges on the requested domain represented as individual TXT records.',
      }),
    ),
  },
  {
    ref: 'AcmeChallengeSet',
    description:
      'The up-to-date ACME challenge set on a domain for an RPC. This contains all of the ACME TXT records that exist on the domain.',
  },
)

export type AcmeChallengeSet = Static<typeof AcmeChallengeSetSchema>

export const RotateChallengesRequestSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({
        description:
          'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
      }),
    ),
    keepExpiredRecords: Type.Optional(
      Type.Boolean({
        description: 'Keep records older than 30 days that were used for previous requests.',
      }),
    ),
    recordsToAdd: Type.Optional(
      Type.Array(AcmeTxtRecordSchema, {
        description:
          'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
      }),
    ),
    recordsToRemove: Type.Optional(
      Type.Array(AcmeTxtRecordSchema, { description: 'ACME TXT record challenges to remove.' }),
    ),
  },
  {
    ref: 'RotateChallengesRequest',
    description:
      'The request message for the RotateChallenges RPC. Requires an access token, a root domain, and either records_to_add or records_to_remove to be populated. Records may be set for multiple subdomains at once to support SAN requests for multiple subdomains in a single domain. By default, ACME TXT record challenges that are older than 30 days will be removed. Set `keep_expired_records` to false if this behavior is undesired. There is a record maximum of 100 records per domain including expired records. Any request sent that would exceed this maximum will result in a FAILED_PRECONDITION error. NEXT ID: 6',
  },
)

export type RotateChallengesRequest = Static<typeof RotateChallengesRequestSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
