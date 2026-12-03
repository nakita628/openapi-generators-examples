import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteReportDefinitionRequestSchema } from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServiceDeleteReportDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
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
        'x-amz-target': "'AWSOrigamiServiceGatewayService.DeleteReportDefinition'",
      }),
    ),
    sValidator('json', DeleteReportDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
