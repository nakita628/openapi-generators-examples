import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateServerRequestSchema } from '../components'

export const xAmzTargetOpsWorksCmV20161101CreateServerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer',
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
      'x-amz-target': Type.Literal('OpsWorksCM_V2016_11_01.CreateServer'),
    }),
  ),
  tbValidator('json', CreateServerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
