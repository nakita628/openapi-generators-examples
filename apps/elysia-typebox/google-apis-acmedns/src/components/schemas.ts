import { t } from 'elysia'

export const AcmeTxtRecordSchema = t.Object(
  {
    digest: t.Optional(
      t.String({
        description:
          'Holds the ACME challenge data put in the TXT record. This will be checked to be a valid TXT record data entry.',
      }),
    ),
    fqdn: t.Optional(
      t.String({
        description:
          'The domain/subdomain for the record. In a request, this MAY be Unicode or Punycode. In a response, this will be in Unicode. The fqdn MUST contain the root_domain field on the request.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when this record was last updated. This will be in UTC time.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The TXT record message that represents an ACME DNS-01 challenge.' },
)

export const AcmeChallengeSetSchema = t.Object(
  {
    record: t.Optional(
      t.Array(AcmeTxtRecordSchema, {
        description:
          'The ACME challenges on the requested domain represented as individual TXT records.',
      }),
    ),
  },
  {
    description:
      'The up-to-date ACME challenge set on a domain for an RPC. This contains all of the ACME TXT records that exist on the domain.',
  },
)

export const RotateChallengesRequestSchema = t.Object(
  {
    accessToken: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
      }),
    ),
    keepExpiredRecords: t.Optional(
      t.Boolean({
        description: 'Keep records older than 30 days that were used for previous requests.',
      }),
    ),
    recordsToAdd: t.Optional(
      t.Array(AcmeTxtRecordSchema, {
        description:
          'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
      }),
    ),
    recordsToRemove: t.Optional(
      t.Array(AcmeTxtRecordSchema, { description: 'ACME TXT record challenges to remove.' }),
    ),
  },
  {
    description:
      'The request message for the RotateChallenges RPC. Requires an access token, a root domain, and either records_to_add or records_to_remove to be populated. Records may be set for multiple subdomains at once to support SAN requests for multiple subdomains in a single domain. By default, ACME TXT record challenges that are older than 30 days will be removed. Set `keep_expired_records` to false if this behavior is undesired. There is a record maximum of 100 records per domain including expired records. Any request sent that would exceed this maximum will result in a FAILED_PRECONDITION error. NEXT ID: 6',
  },
)
