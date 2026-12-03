import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DeleteTagsRequestSchema } from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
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
      'x-amz-target': Type.Literal('AWSPoseidonService_V2015_11_01.DeleteTags'),
    }),
  ),
  tbValidator('json', DeleteTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
