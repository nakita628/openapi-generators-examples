import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SendBonusRequestSchema } from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117SendBonusHandler = new Hono().post(
  '/#X-Amz-Target=MTurkRequesterServiceV20170117.SendBonus',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
      'x-amz-target': Type.Literal('MTurkRequesterServiceV20170117.SendBonus'),
    }),
  ),
  tbValidator('json', SendBonusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
