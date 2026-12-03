import { Elysia } from 'elysia'
import {
  ChallengeSchema,
  EmptySchema,
  VerifyChallengeResponseRequestSchema,
  VerifyChallengeResponseResultSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Challenge: ChallengeSchema,
    Empty: EmptySchema,
    VerifyChallengeResponseRequest: VerifyChallengeResponseRequestSchema,
    VerifyChallengeResponseResult: VerifyChallengeResponseResultSchema,
  })
  .post('/v2/challenge:generate', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.verifiedaccessChallengeGenerateQuery,
    body: 'Empty',
    response: { 200: 'Challenge' },
    detail: {
      tags: ['challenge'],
      description: 'Generates a new challenge.',
      operationId: 'verifiedaccess.challenge.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/verifiedaccess'],
          Oauth2c: ['https://www.googleapis.com/auth/verifiedaccess'],
        },
      ],
    },
  })
  .post('/v2/challenge:verify', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.verifiedaccessChallengeVerifyQuery,
    body: 'VerifyChallengeResponseRequest',
    response: { 200: 'VerifyChallengeResponseResult' },
    detail: {
      tags: ['challenge'],
      description: 'Verifies the challenge response.',
      operationId: 'verifiedaccess.challenge.verify',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/verifiedaccess'],
          Oauth2c: ['https://www.googleapis.com/auth/verifiedaccess'],
        },
      ],
    },
  })
