import { Hono } from 'hono'
import { postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionHandler } from '../routes'

export const xAmzTargetAwsOrigamiServiceGatewayServiceDeleteReportDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
    postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
