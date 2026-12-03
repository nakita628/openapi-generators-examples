import { Elysia } from 'elysia'
import {
  ApplicationInfoSchema,
  ApplicationInfoListSchema,
  AutoConfigEnabledSchema,
  CWEMonitorEnabledSchema,
  DiscoveryTypeSchema,
  InternalServerExceptionSchema,
  LifeCycleSchema,
  ListApplicationsRequestSchema,
  ListApplicationsResponseSchema,
  MaxEntitiesSchema,
  OpsCenterEnabledSchema,
  OpsItemSNSTopicArnSchema,
  PaginationTokenSchema,
  RemarksSchema,
  ResourceGroupNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceListapplicationsModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceListapplications = new Elysia()
  .model({
    ApplicationInfo: ApplicationInfoSchema,
    ApplicationInfoList: ApplicationInfoListSchema,
    AutoConfigEnabled: AutoConfigEnabledSchema,
    CWEMonitorEnabled: CWEMonitorEnabledSchema,
    DiscoveryType: DiscoveryTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    LifeCycle: LifeCycleSchema,
    ListApplicationsRequest: ListApplicationsRequestSchema,
    ListApplicationsResponse: ListApplicationsResponseSchema,
    MaxEntities: MaxEntitiesSchema,
    OpsCenterEnabled: OpsCenterEnabledSchema,
    OpsItemSNSTopicArn: OpsItemSNSTopicArnSchema,
    PaginationToken: PaginationTokenSchema,
    Remarks: RemarksSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetEc2windowsbarleyserviceListapplicationsModel.ListApplicationsQuery,
      headers: XAmzTargetEc2windowsbarleyserviceListapplicationsModel.ListApplicationsHeaders,
      body: 'ListApplicationsRequest',
      response: {
        200: 'ListApplicationsResponse',
        480: 'ValidationException',
        481: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Lists the IDs of the applications that you are monitoring. ',
        operationId: 'ListApplications',
      },
    },
  )
