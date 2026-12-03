import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcmeTxtRecordSchema = type({
  'digest?': type('string').describe(
    'Holds the ACME challenge data put in the TXT record. This will be checked to be a valid TXT record data entry.',
  ),
  'fqdn?': type('string').describe(
    'The domain/subdomain for the record. In a request, this MAY be Unicode or Punycode. In a response, this will be in Unicode. The fqdn MUST contain the root_domain field on the request.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time when this record was last updated. This will be in UTC time.',
  ),
}).describe('The TXT record message that represents an ACME DNS-01 challenge.')

export type AcmeTxtRecord = typeof AcmeTxtRecordSchema.infer

export const AcmeChallengeSetSchema = type({
  'record?': type(AcmeTxtRecordSchema)
    .array()
    .describe('The ACME challenges on the requested domain represented as individual TXT records.'),
}).describe(
  'The up-to-date ACME challenge set on a domain for an RPC. This contains all of the ACME TXT records that exist on the domain.',
)

export type AcmeChallengeSet = typeof AcmeChallengeSetSchema.infer

export const RotateChallengesRequestSchema = type({
  'accessToken?': type('string').describe(
    'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
  ),
  'keepExpiredRecords?': type('boolean').describe(
    'Keep records older than 30 days that were used for previous requests.',
  ),
  'recordsToAdd?': type(AcmeTxtRecordSchema)
    .array()
    .describe('ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.'),
  'recordsToRemove?': type(AcmeTxtRecordSchema)
    .array()
    .describe('ACME TXT record challenges to remove.'),
}).describe(
  'The request message for the RotateChallenges RPC. Requires an access token, a root domain, and either records_to_add or records_to_remove to be populated. Records may be set for multiple subdomains at once to support SAN requests for multiple subdomains in a single domain. By default, ACME TXT record challenges that are older than 30 days will be removed. Set `keep_expired_records` to false if this behavior is undesired. There is a record maximum of 100 records per domain including expired records. Any request sent that would exceed this maximum will result in a FAILED_PRECONDITION error. NEXT ID: 6',
)

export type RotateChallengesRequest = typeof RotateChallengesRequestSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV1AcmeChallengeSetsRootDomainHandler = defineHandler({
  param: { '~standard': type({ rootDomain: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AcmeChallengeSetSchema['~standard'] },
})

export const postV1AcmeChallengeSetsRootDomainRotateChallengesHandler = defineHandler({
  param: { '~standard': type({ rootDomain: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': RotateChallengesRequestSchema['~standard'] },
  response: { '~standard': AcmeChallengeSetSchema['~standard'] },
})
