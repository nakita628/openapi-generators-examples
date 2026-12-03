import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetSavingsPlansCoverageRequestSchema } from '../components'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansCoverageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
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
      'x-amz-target': Type.Literal('AWSInsightsIndexService.GetSavingsPlansCoverage'),
    }),
  ),
  tbValidator('json', GetSavingsPlansCoverageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
