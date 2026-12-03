import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateCompanyNetworkConfigurationResponseSchema,
  SubnetIdSchema,
  SecurityGroupIdSchema,
} from '../components'

export const updateCompanyNetworkConfigurationHandler = new Hono().post(
  '/updateCompanyNetworkConfiguration',
  describeRoute({
    deprecated: true,
    operationId: 'UpdateCompanyNetworkConfiguration',
    description: 'Updates the company network configuration for the fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateCompanyNetworkConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerErrorException',
        content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      VpcId: type('string')
        .and(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .describe('The VPC with connectivity to associated websites.'),
      SubnetIds: type(SubnetIdSchema)
        .array()
        .describe(
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        ),
      SecurityGroupIds: type(type(SecurityGroupIdSchema).array())
        .and(type('unknown[] <= 5'))
        .describe('The security groups associated with access to the provided subnets.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
