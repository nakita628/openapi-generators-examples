import { Elysia } from 'elysia'
import { AcmeChallengeSetSchema, AcmeTxtRecordSchema } from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({ AcmeChallengeSet: AcmeChallengeSetSchema, AcmeTxtRecord: AcmeTxtRecordSchema })
  .get('/v1/acmeChallengeSets/:rootDomain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.acmednsAcmeChallengeSetsGetParams,
    query: V1Model.acmednsAcmeChallengeSetsGetQuery,
    response: { 200: 'AcmeChallengeSet' },
    detail: {
      tags: ['acmeChallengeSets'],
      description:
        'Gets the ACME challenge set for a given domain name. Domain names must be provided in Punycode.',
      operationId: 'acmedns.acmeChallengeSets.get',
    },
  })
