import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AcmeChallengeSetSchema, AcmeTxtRecordSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AcmeChallengeSetsRootDomain: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        rootDomain: 'string',
      }),
    )
    .output(AcmeChallengeSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AcmeChallengeSetsRootDomainRotateChallenges: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        rootDomain: 'string',
        'accessToken?': type('string').describe(
          'Required. ACME DNS access token. This is a base64 token secret that is procured from the Google Domains website. It authorizes ACME TXT record updates for a domain.',
        ),
        'keepExpiredRecords?': type('boolean').describe(
          'Keep records older than 30 days that were used for previous requests.',
        ),
        'recordsToAdd?': type(AcmeTxtRecordSchema)
          .array()
          .describe(
            'ACME TXT record challenges to add. Supports multiple challenges on the same FQDN.',
          ),
        'recordsToRemove?': type(AcmeTxtRecordSchema)
          .array()
          .describe('ACME TXT record challenges to remove.'),
      }),
    )
    .output(AcmeChallengeSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
