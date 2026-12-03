import { Elysia } from 'elysia'
import {
  BooleanSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  InvalidTokenExceptionSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ResourceOwnerCheckExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateSubnetChangeProtectionRequestSchema,
  UpdateSubnetChangeProtectionResponseSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112UpdatesubnetchangeprotectionModel } from './model'

export const xAmzTargetNetworkfirewall20201112Updatesubnetchangeprotection = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceOwnerCheckException: ResourceOwnerCheckExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateSubnetChangeProtectionRequest: UpdateSubnetChangeProtectionRequestSchema,
    UpdateSubnetChangeProtectionResponse: UpdateSubnetChangeProtectionResponseSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112UpdatesubnetchangeprotectionModel.UpdateSubnetChangeProtectionHeaders,
      body: 'UpdateSubnetChangeProtectionRequest',
      response: {
        200: 'UpdateSubnetChangeProtectionResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InvalidTokenException',
        485: 'ResourceOwnerCheckException',
      },
      detail: { tags: [], description: '<p/>', operationId: 'UpdateSubnetChangeProtection' },
    },
  )
