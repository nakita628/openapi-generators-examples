import { Hono } from 'hono'
import { postV2ChallengeGenerateHandler, postV2ChallengeVerifyHandler } from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/challenge:generate',
    postV2ChallengeGenerateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/challenge:verify',
    postV2ChallengeVerifyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
