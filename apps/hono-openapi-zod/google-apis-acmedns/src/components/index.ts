import { resolver } from 'hono-openapi'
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
  .meta({ ref: 'AcmeTxtRecord' })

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
  .meta({ ref: 'AcmeChallengeSet' })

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
  .meta({ ref: 'RotateChallengesRequest' })

export type RotateChallengesRequest = z.infer<typeof RotateChallengesRequestSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
