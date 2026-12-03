import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetRoomRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessGetRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetRoom',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.GetRoom'",
    }),
  ),
  sValidator('json', GetRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
