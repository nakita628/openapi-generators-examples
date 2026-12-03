import { Elysia } from 'elysia'
import {
  EncryptionConfigurationSchema,
  EncryptionTypeSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  InvalidTokenExceptionSchema,
  KeyIdSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ResourceOwnerCheckExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateFirewallEncryptionConfigurationRequestSchema,
  UpdateFirewallEncryptionConfigurationResponseSchema,
  UpdateTokenSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112UpdatefirewallencryptionconfigurationModel } from './model'

export const xAmzTargetNetworkfirewall20201112Updatefirewallencryptionconfiguration = new Elysia()
  .model({
    EncryptionConfiguration: EncryptionConfigurationSchema,
    EncryptionType: EncryptionTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidTokenException: InvalidTokenExceptionSchema,
    KeyId: KeyIdSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceOwnerCheckException: ResourceOwnerCheckExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateFirewallEncryptionConfigurationRequest:
      UpdateFirewallEncryptionConfigurationRequestSchema,
    UpdateFirewallEncryptionConfigurationResponse:
      UpdateFirewallEncryptionConfigurationResponseSchema,
    UpdateToken: UpdateTokenSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112UpdatefirewallencryptionconfigurationModel.UpdateFirewallEncryptionConfigurationHeaders,
      body: 'UpdateFirewallEncryptionConfigurationRequest',
      response: {
        200: 'UpdateFirewallEncryptionConfigurationResponse',
        480: 'InvalidRequestException',
        481: 'InternalServerError',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InvalidTokenException',
        485: 'ResourceOwnerCheckException',
      },
      detail: {
        tags: [],
        description:
          'A complex type that contains settings for encryption of your firewall resources.',
        operationId: 'UpdateFirewallEncryptionConfiguration',
      },
    },
  )
