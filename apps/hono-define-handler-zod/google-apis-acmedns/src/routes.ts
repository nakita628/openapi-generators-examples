import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcmeTxtRecordSchema = z
  .object({
    digest: z
      .string()
      .meta({
        description:
          'Holds the ACME challenge data put in the TXT record. This will be checked to be a valid TXT record data entry.',
      })
      .exactOptional(),
    fqdn: z
      .string()
      .meta({
        description:
          'The domain/subdomain for the record. In a request, this MAY be Unicode or Punycode. In a response, this will be in Unicode. The fqdn MUST contain the root_domain field on the request.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The time when this record was last updated. This will be in UTC time.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The TXT record message that represents an ACME DNS-01 challenge.' })

export type AcmeTxtRecord = z.infer<typeof AcmeTxtRecordSchema>

export const AcmeChallengeSetSchema = z
  .object({
    record: z
      .array(AcmeTxtRecordSchema)
      .meta({
        description:
          'The ACME challenges on the requested domain represented as individual TXT records.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The up-to-date ACME challenge set on a domain for an RPC. This contains all of the ACME TXT records that exist on the domain.',
  })

export type AcmeChallengeSet = z.infer<typeof AcmeChallengeSetSchema>

export const RotateChallengesRequestSchema = z
  .object({
    accessToken: z
      .string()
      .meta({
        description:
          'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
      })
      .exactOptional(),
    keepExpiredRecords: z
      .boolean()
      .meta({
        description: 'Keep records older than 30 days that were used for previous requests.',
      })
      .exactOptional(),
    recordsToAdd: z
      .array(AcmeTxtRecordSchema)
      .meta({
        description:
          'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
      })
      .exactOptional(),
    recordsToRemove: z
      .array(AcmeTxtRecordSchema)
      .meta({ description: 'ACME TXT record challenges to remove.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request message for the RotateChallenges RPC. Requires an access token, a root domain, and either records_to_add or records_to_remove to be populated. Records may be set for multiple subdomains at once to support SAN requests for multiple subdomains in a single domain. By default, ACME TXT record challenges that are older than 30 days will be removed. Set `keep_expired_records` to false if this behavior is undesired. There is a record maximum of 100 records per domain including expired records. Any request sent that would exceed this maximum will result in a FAILED_PRECONDITION error. NEXT ID: 6',
  })

export type RotateChallengesRequest = z.infer<typeof RotateChallengesRequestSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const getV1AcmeChallengeSetsRootDomainHandler = defineHandler({
  param: z.object({ rootDomain: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AcmeChallengeSetSchema,
})

export const postV1AcmeChallengeSetsRootDomainRotateChallengesHandler = defineHandler({
  param: z.object({ rootDomain: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RotateChallengesRequestSchema,
  response: AcmeChallengeSetSchema,
})
