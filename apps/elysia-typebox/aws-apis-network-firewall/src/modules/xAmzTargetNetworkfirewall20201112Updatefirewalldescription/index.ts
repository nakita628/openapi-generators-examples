import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  InvalidTokenExceptionSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateFirewallDescriptionRequestSchema,
  UpdateFirewallDescriptionResponseSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112UpdatefirewalldescriptionModel } from './model'

export const xAmzTargetNetworkfirewall20201112Updatefirewalldescription = new Elysia()
  .model({
    Description: DescriptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateFirewallDescriptionRequest: UpdateFirewallDescriptionRequestSchema,
    UpdateFirewallDescriptionResponse: UpdateFirewallDescriptionResponseSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112UpdatefirewalldescriptionModel.UpdateFirewallDescriptionHeaders,
      body: 'UpdateFirewallDescriptionRequest',
      response: {
        200: 'UpdateFirewallDescriptionResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InvalidTokenException',
      },
      detail: {
        tags: [],
        description:
          "Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. ",
        operationId: 'UpdateFirewallDescription',
      },
    },
  )
