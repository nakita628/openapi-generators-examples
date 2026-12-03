import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  LoadBalancerAttributeNameSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  OperationSchema,
  OperationFailureExceptionSchema,
  OperationListSchema,
  OperationStatusSchema,
  OperationTypeSchema,
  RegionNameSchema,
  ResourceLocationSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ServiceExceptionSchema,
  StringMax256Schema,
  UnauthenticatedExceptionSchema,
  UpdateLoadBalancerAttributeRequestSchema,
  UpdateLoadBalancerAttributeResultSchema,
  BooleanSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128UpdateloadbalancerattributeModel } from './model'

export const xAmzTargetLightsail20161128Updateloadbalancerattribute = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountSetupInProgressException: AccountSetupInProgressExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    LoadBalancerAttributeName: LoadBalancerAttributeNameSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Operation: OperationSchema,
    OperationFailureException: OperationFailureExceptionSchema,
    OperationList: OperationListSchema,
    OperationStatus: OperationStatusSchema,
    OperationType: OperationTypeSchema,
    RegionName: RegionNameSchema,
    ResourceLocation: ResourceLocationSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ServiceException: ServiceExceptionSchema,
    StringMax256: StringMax256Schema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    UpdateLoadBalancerAttributeRequest: UpdateLoadBalancerAttributeRequestSchema,
    UpdateLoadBalancerAttributeResult: UpdateLoadBalancerAttributeResultSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.UpdateLoadBalancerAttribute',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128UpdateloadbalancerattributeModel.UpdateLoadBalancerAttributeHeaders,
      body: 'UpdateLoadBalancerAttributeRequest',
      response: {
        200: 'UpdateLoadBalancerAttributeResult',
        480: 'ServiceException',
        481: 'InvalidInputException',
        482: 'NotFoundException',
        483: 'OperationFailureException',
        484: 'AccessDeniedException',
        485: 'AccountSetupInProgressException',
        486: 'UnauthenticatedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the specified attribute for a load balancer. You can only update one attribute at a time.</p> <p>The <code>update load balancer attribute</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>load balancer name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
        operationId: 'UpdateLoadBalancerAttribute',
      },
    },
  )
