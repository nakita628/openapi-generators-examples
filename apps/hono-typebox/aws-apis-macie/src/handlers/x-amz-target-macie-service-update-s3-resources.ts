import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateS3ResourcesRequestSchema } from '../components'

export const xAmzTargetMacieServiceUpdateS3ResourcesHandler = new Hono().post(
  '/#X-Amz-Target=MacieService.UpdateS3Resources',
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
      'x-amz-target': Type.Literal('MacieService.UpdateS3Resources'),
    }),
  ),
  tbValidator('json', UpdateS3ResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
