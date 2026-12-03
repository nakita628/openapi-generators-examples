import { Hono } from 'hono'
import { postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler } from '../routes'

export const xAmzTargetAwsOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
