import { Elysia } from 'elysia'
import {
  ApplicationComponentSchema,
  ComponentNameSchema,
  DescribeComponentRequestSchema,
  DescribeComponentResponseSchema,
  DetectedWorkloadSchema,
  InternalServerExceptionSchema,
  MetaDataValueSchema,
  MonitorSchema,
  OsTypeSchema,
  RemarksSchema,
  ResourceARNSchema,
  ResourceGroupNameSchema,
  ResourceListSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  TierSchema,
  ValidationExceptionSchema,
  WorkloadMetaDataSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceDescribecomponentModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceDescribecomponent = new Elysia()
  .model({
    ApplicationComponent: ApplicationComponentSchema,
    ComponentName: ComponentNameSchema,
    DescribeComponentRequest: DescribeComponentRequestSchema,
    DescribeComponentResponse: DescribeComponentResponseSchema,
    DetectedWorkload: DetectedWorkloadSchema,
    InternalServerException: InternalServerExceptionSchema,
    MetaDataValue: MetaDataValueSchema,
    Monitor: MonitorSchema,
    OsType: OsTypeSchema,
    Remarks: RemarksSchema,
    ResourceARN: ResourceARNSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceList: ResourceListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    Tier: TierSchema,
    ValidationException: ValidationExceptionSchema,
    WorkloadMetaData: WorkloadMetaDataSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceDescribecomponentModel.DescribeComponentHeaders,
    body: 'DescribeComponentRequest',
    response: {
      200: 'DescribeComponentResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Describes a component and lists the resources that are grouped together in a component.',
      operationId: 'DescribeComponent',
    },
  })
