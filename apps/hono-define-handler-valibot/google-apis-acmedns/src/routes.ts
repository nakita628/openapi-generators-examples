import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcmeTxtRecordSchema = v.pipe(
  v.partial(
    v.object({
      digest: v.pipe(
        v.string(),
        v.description(
          'Holds the ACME challenge data put in the TXT record. This will be checked to be a valid TXT record data entry.',
        ),
      ),
      fqdn: v.pipe(
        v.string(),
        v.description(
          'The domain/subdomain for the record. In a request, this MAY be Unicode or Punycode. In a response, this will be in Unicode. The fqdn MUST contain the root_domain field on the request.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when this record was last updated. This will be in UTC time.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The TXT record message that represents an ACME DNS-01 challenge.'),
)

export type AcmeTxtRecord = v.InferOutput<typeof AcmeTxtRecordSchema>

export const AcmeChallengeSetSchema = v.pipe(
  v.partial(
    v.object({
      record: v.pipe(
        v.array(AcmeTxtRecordSchema),
        v.description(
          'The ACME challenges on the requested domain represented as individual TXT records.',
        ),
      ),
    }),
  ),
  v.description(
    'The up-to-date ACME challenge set on a domain for an RPC. This contains all of the ACME TXT records that exist on the domain.',
  ),
)

export type AcmeChallengeSet = v.InferOutput<typeof AcmeChallengeSetSchema>

export const RotateChallengesRequestSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.string(),
        v.description(
          'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
        ),
      ),
      keepExpiredRecords: v.pipe(
        v.boolean(),
        v.description('Keep records older than 30 days that were used for previous requests.'),
      ),
      recordsToAdd: v.pipe(
        v.array(AcmeTxtRecordSchema),
        v.description(
          'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
        ),
      ),
      recordsToRemove: v.pipe(
        v.array(AcmeTxtRecordSchema),
        v.description('ACME TXT record challenges to remove.'),
      ),
    }),
  ),
  v.description(
    'The request message for the RotateChallenges RPC. Requires an access token, a root domain, and either records_to_add or records_to_remove to be populated. Records may be set for multiple subdomains at once to support SAN requests for multiple subdomains in a single domain. By default, ACME TXT record challenges that are older than 30 days will be removed. Set `keep_expired_records` to false if this behavior is undesired. There is a record maximum of 100 records per domain including expired records. Any request sent that would exceed this maximum will result in a FAILED_PRECONDITION error. NEXT ID: 6',
  ),
)

export type RotateChallengesRequest = v.InferOutput<typeof RotateChallengesRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getV1AcmeChallengeSetsRootDomainHandler = defineHandler({
  param: v.object({ rootDomain: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AcmeChallengeSetSchema,
})

export const postV1AcmeChallengeSetsRootDomainRotateChallengesHandler = defineHandler({
  param: v.object({ rootDomain: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: RotateChallengesRequestSchema,
  response: AcmeChallengeSetSchema,
})
