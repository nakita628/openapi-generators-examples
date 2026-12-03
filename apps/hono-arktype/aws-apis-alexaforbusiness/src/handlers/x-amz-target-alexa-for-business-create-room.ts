import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateRoomRequestSchema } from '../components'

export const xAmzTargetAlexaForBusinessCreateRoomHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateRoom',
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
      'x-amz-target': "'AlexaForBusiness.CreateRoom'",
    }),
  ),
  sValidator('json', CreateRoomRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
