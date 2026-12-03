import { Hono } from 'hono'
import {
  getV1AcmeChallengeSetsRootDomainHandler,
  postV1AcmeChallengeSetsRootDomainRotateChallengesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/acmeChallengeSets/:rootDomain',
    getV1AcmeChallengeSetsRootDomainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/acmeChallengeSets/:rootDomain:rotateChallenges',
    postV1AcmeChallengeSetsRootDomainRotateChallengesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
