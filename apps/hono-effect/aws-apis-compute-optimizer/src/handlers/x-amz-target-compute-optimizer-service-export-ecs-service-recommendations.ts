import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExportECSServiceRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceExportEcsServiceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal('ComputeOptimizerService.ExportECSServiceRecommendations'),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExportECSServiceRecommendationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
