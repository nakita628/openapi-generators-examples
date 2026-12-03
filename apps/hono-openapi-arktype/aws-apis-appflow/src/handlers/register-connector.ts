import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
  RegisterConnectorResponseSchema,
  LambdaConnectorProvisioningConfigSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
} from '../components'

export const registerConnectorHandler = new Hono().post(
  '/register-connector',
  describeRoute({
    operationId: 'RegisterConnector',
    description:
      'Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RegisterConnectorResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '485': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '486': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '487': {
        description: 'ConnectorServerException',
        content: { 'application/json': { schema: resolver(ConnectorServerExceptionSchema) } },
      },
      '488': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': { schema: resolver(ConnectorAuthenticationExceptionSchema) },
        },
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
      'connectorLabel?': type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        ),
      'description?': type('string')
        .and(/[\s\w\/!@#+=.-]*/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe("A description about the connector that's being registered."),
      'connectorProvisioningType?': type("'LAMBDA'").describe(
        'The type of provisioning that the connector supports, such as Lambda.',
      ),
      'connectorProvisioningConfig?': type({
        'lambda?': type(LambdaConnectorProvisioningConfigSchema).and(
          type('unknown').describe(
            'Contains information about the configuration of the lambda which is being registered as the connector.',
          ),
        ),
      }).describe(
        'Contains information about the configuration of the connector being registered.',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
