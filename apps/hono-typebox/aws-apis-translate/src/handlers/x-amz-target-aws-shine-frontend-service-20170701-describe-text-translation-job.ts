import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeTextTranslationJobRequestSchema } from '../components'

export const xAmzTargetAwsShineFrontendService20170701DescribeTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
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
        'x-amz-target': Type.Literal('AWSShineFrontendService_20170701.DescribeTextTranslationJob'),
      }),
    ),
    tbValidator('json', DescribeTextTranslationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
