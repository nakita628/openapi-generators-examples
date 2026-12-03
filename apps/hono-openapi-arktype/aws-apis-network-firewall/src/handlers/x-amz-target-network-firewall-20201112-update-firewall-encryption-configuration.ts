import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTokenExceptionSchema,
  ResourceOwnerCheckExceptionSchema,
  UpdateFirewallEncryptionConfigurationResponseSchema,
  UpdateFirewallEncryptionConfigurationRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    describeRoute({
      operationId: 'UpdateFirewallEncryptionConfiguration',
      description:
        'A complex type that contains settings for encryption of your firewall resources.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateFirewallEncryptionConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'InvalidTokenException',
          content: { 'application/json': { schema: resolver(InvalidTokenExceptionSchema) } },
        },
        '485': {
          description: 'ResourceOwnerCheckException',
          content: { 'application/json': { schema: resolver(ResourceOwnerCheckExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'",
      }),
    ),
    validator('json', UpdateFirewallEncryptionConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
