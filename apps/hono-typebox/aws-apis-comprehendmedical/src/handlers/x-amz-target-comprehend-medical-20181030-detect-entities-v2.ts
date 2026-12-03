import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DetectEntitiesV2RequestSchema } from '../components'

export const xAmzTargetComprehendMedical20181030DetectEntitiesV2Handler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.DetectEntitiesV2',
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
      'x-amz-target': Type.Literal('ComprehendMedical_20181030.DetectEntitiesV2'),
    }),
  ),
  tbValidator('json', DetectEntitiesV2RequestSchema),
  (c) => { throw new Error('Not implemented') },
)
