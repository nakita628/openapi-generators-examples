import { Elysia } from 'elysia'
import {
  ApplicationComponentSchema,
  ApplicationComponentListSchema,
  ComponentNameSchema,
  DetectedWorkloadSchema,
  InternalServerExceptionSchema,
  ListComponentsRequestSchema,
  ListComponentsResponseSchema,
  MaxEntitiesSchema,
  MetaDataValueSchema,
  MonitorSchema,
  OsTypeSchema,
  PaginationTokenSchema,
  RemarksSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  TierSchema,
  ValidationExceptionSchema,
  WorkloadMetaDataSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceListcomponentsModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceListcomponents = new Elysia()
  .model({
    ApplicationComponent: ApplicationComponentSchema,
    ApplicationComponentList: ApplicationComponentListSchema,
    ComponentName: ComponentNameSchema,
    DetectedWorkload: DetectedWorkloadSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListComponentsRequest: ListComponentsRequestSchema,
    ListComponentsResponse: ListComponentsResponseSchema,
    MaxEntities: MaxEntitiesSchema,
    MetaDataValue: MetaDataValueSchema,
    Monitor: MonitorSchema,
    OsType: OsTypeSchema,
    PaginationToken: PaginationTokenSchema,
    Remarks: RemarksSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    Tier: TierSchema,
    ValidationException: ValidationExceptionSchema,
    WorkloadMetaData: WorkloadMetaDataSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.ListComponents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetEc2windowsbarleyserviceListcomponentsModel.ListComponentsQuery,
    headers: XAmzTargetEc2windowsbarleyserviceListcomponentsModel.ListComponentsHeaders,
    body: 'ListComponentsRequest',
    response: {
      200: 'ListComponentsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists the auto-grouped, standalone, and custom components of the application.',
      operationId: 'ListComponents',
    },
  })
