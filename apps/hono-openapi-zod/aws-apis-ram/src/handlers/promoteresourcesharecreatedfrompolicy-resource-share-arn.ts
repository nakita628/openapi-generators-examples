import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidStateTransitionExceptionSchema,
  ResourceShareLimitExceededExceptionSchema,
  InvalidParameterExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  PromoteResourceShareCreatedFromPolicyResponseSchema,
  UnmatchedPolicyPermissionExceptionSchema,
} from '../components'

export const promoteresourcesharecreatedfrompolicyResourceShareArnHandler = new Hono().post(
  '/promoteresourcesharecreatedfrompolicy#resourceShareArn',
  describeRoute({
    operationId: 'PromoteResourceShareCreatedFromPolicy',
    description:
      "<p>When you attach a resource-based policy to a resource, RAM automatically creates a resource share of <code>featureSet</code>=<code>CREATED_FROM_POLICY</code> with a managed permission that has the same IAM permissions as the original resource-based policy. However, this type of managed permission is visible to only the resource share owner, and the associated resource share can't be modified by using RAM.</p> <p>This operation promotes the resource share to a <code>STANDARD</code> resource share that is fully manageable in RAM. When you promote a resource share, you can then manage the resource share in RAM and it becomes visible to all of the principals you shared it with.</p> <important> <p>Before you perform this operation, you should first run <a>PromotePermissionCreatedFromPolicy</a>to ensure that you have an appropriate customer managed permission that can be associated with this resource share after its is promoted. If this operation can't find a managed permission that exactly matches the existing <code>CREATED_FROM_POLICY</code> permission, then this operation fails.</p> </important>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(PromoteResourceShareCreatedFromPolicyResponseSchema),
          },
        },
      },
      '480': {
        description: 'MalformedArnException',
        content: { 'application/json': { schema: resolver(MalformedArnExceptionSchema) } },
      },
      '481': {
        description: 'ResourceShareLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourceShareLimitExceededExceptionSchema) },
        },
      },
      '482': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'MissingRequiredParameterException',
        content: {
          'application/json': { schema: resolver(MissingRequiredParameterExceptionSchema) },
        },
      },
      '485': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '486': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '487': {
        description: 'UnknownResourceException',
        content: { 'application/json': { schema: resolver(UnknownResourceExceptionSchema) } },
      },
      '488': {
        description: 'InvalidStateTransitionException',
        content: {
          'application/json': { schema: resolver(InvalidStateTransitionExceptionSchema) },
        },
      },
      '489': {
        description: 'UnmatchedPolicyPermissionException',
        content: {
          'application/json': { schema: resolver(UnmatchedPolicyPermissionExceptionSchema) },
        },
      },
    },
  }),
  validator('query', z.object({ resourceShareArn: z.string() })),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
