import { Elysia } from 'elysia'
import {
  BooleanSchema,
  InvalidParameterExceptionSchema,
  InvalidStateTransitionExceptionSchema,
  MalformedArnExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PromoteResourceShareCreatedFromPolicyResponseSchema,
  ResourceShareLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnknownResourceExceptionSchema,
  UnmatchedPolicyPermissionExceptionSchema,
} from '../../components/schemas'
import { PromoteresourcesharecreatedfrompolicyResourcesharearnModel } from './model'

export const promoteresourcesharecreatedfrompolicyResourcesharearn = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidStateTransitionException: InvalidStateTransitionExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    MissingRequiredParameterException: MissingRequiredParameterExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PromoteResourceShareCreatedFromPolicyResponse:
      PromoteResourceShareCreatedFromPolicyResponseSchema,
    ResourceShareLimitExceededException: ResourceShareLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
    UnmatchedPolicyPermissionException: UnmatchedPolicyPermissionExceptionSchema,
  })
  .post('/promoteresourcesharecreatedfrompolicy#resourceShareArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      PromoteresourcesharecreatedfrompolicyResourcesharearnModel.PromoteResourceShareCreatedFromPolicyQuery,
    headers:
      PromoteresourcesharecreatedfrompolicyResourcesharearnModel.PromoteResourceShareCreatedFromPolicyHeaders,
    response: {
      200: 'PromoteResourceShareCreatedFromPolicyResponse',
      480: 'MalformedArnException',
      481: 'ResourceShareLimitExceededException',
      482: 'OperationNotPermittedException',
      483: 'InvalidParameterException',
      484: 'MissingRequiredParameterException',
      485: 'ServerInternalException',
      486: 'ServiceUnavailableException',
      487: 'UnknownResourceException',
      488: 'InvalidStateTransitionException',
      489: 'UnmatchedPolicyPermissionException',
    },
    detail: {
      tags: [],
      description:
        "<p>When you attach a resource-based policy to a resource, RAM automatically creates a resource share of <code>featureSet</code>=<code>CREATED_FROM_POLICY</code> with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM.</p> <p>This operation promotes the resource share to a <code>STANDARD</code> resource share that is fully manageable in RAM. When you promote a resource share, you can then manage the resource share in RAM and it becomes visible to all of the principals you shared it with.</p> <important> <p>Before you perform this operation, you should first run <a>PromotePermissionCreatedFromPolicy</a>to ensure that you have an appropriate customer managed permission that can be associated with this resource share after its is promoted. If this operation can't find a managed permission that exactly matches the existing <code>CREATED_FROM_POLICY</code> permission, then this operation fails.</p> </important>",
      operationId: 'PromoteResourceShareCreatedFromPolicy',
    },
  })
