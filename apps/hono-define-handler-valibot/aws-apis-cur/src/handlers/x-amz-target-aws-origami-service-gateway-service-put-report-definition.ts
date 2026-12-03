import { Hono } from 'hono'
import { postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionHandler } from '../routes'

export const xAmzTargetAwsOrigamiServiceGatewayServicePutReportDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
  postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
