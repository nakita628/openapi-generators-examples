import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutReportDefinitionRequestSchema } from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServicePutReportDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrigamiServiceGatewayService.PutReportDefinition'",
    }),
  ),
  sValidator('json', PutReportDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
