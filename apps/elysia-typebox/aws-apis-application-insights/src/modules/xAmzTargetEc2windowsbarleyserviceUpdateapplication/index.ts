import { Elysia } from 'elysia'
import {
  ApplicationInfoSchema,
  AutoConfigEnabledSchema,
  CWEMonitorEnabledSchema,
  DiscoveryTypeSchema,
  InternalServerExceptionSchema,
  LifeCycleSchema,
  OpsCenterEnabledSchema,
  OpsItemSNSTopicArnSchema,
  RemarksSchema,
  RemoveSNSTopicSchema,
  ResourceGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  UpdateApplicationRequestSchema,
  UpdateApplicationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetEc2windowsbarleyserviceUpdateapplicationModel } from './model'

export const xAmzTargetEc2windowsbarleyserviceUpdateapplication = new Elysia()
  .model({
    ApplicationInfo: ApplicationInfoSchema,
    AutoConfigEnabled: AutoConfigEnabledSchema,
    CWEMonitorEnabled: CWEMonitorEnabledSchema,
    DiscoveryType: DiscoveryTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    LifeCycle: LifeCycleSchema,
    OpsCenterEnabled: OpsCenterEnabledSchema,
    OpsItemSNSTopicArn: OpsItemSNSTopicArnSchema,
    Remarks: RemarksSchema,
    RemoveSNSTopic: RemoveSNSTopicSchema,
    ResourceGroupName: ResourceGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateApplicationRequest: UpdateApplicationRequestSchema,
    UpdateApplicationResponse: UpdateApplicationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetEc2windowsbarleyserviceUpdateapplicationModel.UpdateApplicationHeaders,
    body: 'UpdateApplicationRequest',
    response: {
      200: 'UpdateApplicationResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: { tags: [], description: 'Updates the application.', operationId: 'UpdateApplication' },
  })
