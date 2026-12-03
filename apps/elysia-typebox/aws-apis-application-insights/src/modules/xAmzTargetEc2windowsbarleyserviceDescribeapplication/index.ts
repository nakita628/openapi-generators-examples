import { Elysia } from 'elysia'
import {
  ApplicationInfoSchema,
  AutoConfigEnabledSchema,
  CWEMonitorEnabledSchema,
  DescribeApplicationRequestSchema,
  DescribeApplicationResponseSchema,
  DiscoveryTypeSchema,
  InternalServerExceptionSchema,
  LifeCycleSchema,
  OpsCenterEnabledSchema,
  OpsItemSNSTopicArnSchema,
  RemarksSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDescribeapplicationModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDescribeapplication = new Elysia()
  .model({
    ApplicationInfo: ApplicationInfoSchema,
    AutoConfigEnabled: AutoConfigEnabledSchema,
    CWEMonitorEnabled: CWEMonitorEnabledSchema,
    DescribeApplicationRequest: DescribeApplicationRequestSchema,
    DescribeApplicationResponse: DescribeApplicationResponseSchema,
    DiscoveryType: DiscoveryTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    LifeCycle: LifeCycleSchema,
    OpsCenterEnabled: OpsCenterEnabledSchema,
    OpsItemSNSTopicArn: OpsItemSNSTopicArnSchema,
    Remarks: RemarksSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceDescribeapplicationModel.DescribeApplicationHeaders,
    body: 'DescribeApplicationRequest',
    response: {
      200: 'DescribeApplicationResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Describes the application.',
      operationId: 'DescribeApplication',
    },
  })
