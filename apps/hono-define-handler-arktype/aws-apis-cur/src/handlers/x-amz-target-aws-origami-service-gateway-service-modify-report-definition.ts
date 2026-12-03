import { Hono } from 'hono'
import { postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionHandler } from '../routes'

export const xAmzTargetAwsOrigamiServiceGatewayServiceModifyReportDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition',
    postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
