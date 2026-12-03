import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListServiceTemplatesInputSchema } from '../components'

export const xAmzTargetAwsProton20200720ListServiceTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServiceTemplates',
  tbValidator(
    'query',
    Type.Object({
      maxResults: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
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
      'x-amz-target': Type.Literal('AwsProton20200720.ListServiceTemplates'),
    }),
  ),
  tbValidator('json', ListServiceTemplatesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
