import { Hono } from 'hono'
import {
  xAmzTargetAwsOrigamiServiceGatewayServiceDeleteReportDefinitionHandler,
  xAmzTargetAwsOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler,
  xAmzTargetAwsOrigamiServiceGatewayServiceModifyReportDefinitionHandler,
  xAmzTargetAwsOrigamiServiceGatewayServicePutReportDefinitionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', xAmzTargetAwsOrigamiServiceGatewayServiceDeleteReportDefinitionHandler)
  .route('/', xAmzTargetAwsOrigamiServiceGatewayServiceDescribeReportDefinitionsHandler)
  .route('/', xAmzTargetAwsOrigamiServiceGatewayServiceModifyReportDefinitionHandler)
  .route('/', xAmzTargetAwsOrigamiServiceGatewayServicePutReportDefinitionHandler)

export default app
