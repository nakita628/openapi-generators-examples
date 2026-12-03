import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeTrustedAdvisorCheckSummariesRequestSchema } from '../components'

export const xAmzTargetAwsSupport20130415DescribeTrustedAdvisorCheckSummariesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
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
        'x-amz-target': Type.Literal('AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries'),
      }),
    ),
    tbValidator('json', DescribeTrustedAdvisorCheckSummariesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
