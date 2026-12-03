import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcmeTxtRecordSchema = Schema.Struct({
  digest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Holds the ACME challenge data put in the TXT record. This will be checked to be a valid TXT record data entry.',
    }),
  ),
  fqdn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The domain/subdomain for the record. In a request, this MAY be Unicode or Punycode. In a response, this will be in Unicode. The fqdn MUST contain the root_domain field on the request.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when this record was last updated. This will be in UTC time.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The TXT record message that represents an ACME DNS-01 challenge.' })

export type AcmeTxtRecord = Schema.Schema.Type<typeof AcmeTxtRecordSchema>

export const AcmeChallengeSetSchema = Schema.Struct({
  record: Schema.optionalKey(
    Schema.Array(AcmeTxtRecordSchema).annotate({
      description:
        'The ACME challenges on the requested domain represented as individual TXT records.',
    }),
  ),
}).annotate({
  description:
    'The up-to-date ACME challenge set on a domain for an RPC. This contains all of the ACME TXT records that exist on the domain.',
})

export type AcmeChallengeSet = Schema.Schema.Type<typeof AcmeChallengeSetSchema>

export const RotateChallengesRequestSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
    }),
  ),
  keepExpiredRecords: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Keep records older than 30 days that were used for previous requests.',
    }),
  ),
  recordsToAdd: Schema.optionalKey(
    Schema.Array(AcmeTxtRecordSchema).annotate({
      description:
        'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
    }),
  ),
  recordsToRemove: Schema.optionalKey(
    Schema.Array(AcmeTxtRecordSchema).annotate({
      description: 'ACME TXT record challenges to remove.',
    }),
  ),
}).annotate({
  description:
    'The request message for the RotateChallenges RPC. Requires an access token, a root domain, and either records_to_add or records_to_remove to be populated. Records may be set for multiple subdomains at once to support SAN requests for multiple subdomains in a single domain. By default, ACME TXT record challenges that are older than 30 days will be removed. Set `keep_expired_records` to false if this behavior is undesired. There is a record maximum of 100 records per domain including expired records. Any request sent that would exceed this maximum will result in a FAILED_PRECONDITION error. NEXT ID: 6',
})

export type RotateChallengesRequest = Schema.Schema.Type<typeof RotateChallengesRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1AcmeChallengeSetsRootDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rootDomain: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AcmeChallengeSetSchema),
})

export const postV1AcmeChallengeSetsRootDomainRotateChallengesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ rootDomain: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RotateChallengesRequestSchema),
  response: Schema.toStandardSchemaV1(AcmeChallengeSetSchema),
})
