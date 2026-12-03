import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConnectorServerExceptionSchema,
  LambdaConnectorProvisioningConfigSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateConnectorRegistrationResponseSchema,
} from '../components'

export const updateConnectorRegistrationHandler = new Hono().post(
  '/update-connector-registration',
  describeRoute({
    operationId: 'UpdateConnectorRegistration',
    description:
      "<p>Updates a custom connector that you've previously registered. This operation updates the connector with one of the following:</p> <ul> <li> <p>The latest version of the AWS Lambda function that's assigned to the connector</p> </li> <li> <p>A new AWS Lambda function that you specify</p> </li> </ul>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateConnectorRegistrationResponseSchema) },
        },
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      connectorLabel: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          'The name of the connector. The name is unique for each connector registration in your AWS account.',
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\w\/!@#+=.-]*/), v.maxCodePoints(1024)),
          v.description("A description about the update that you're applying to the connector."),
        ),
      ),
      connectorProvisioningConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              lambda: v.intersect([
                LambdaConnectorProvisioningConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains information about the configuration of the lambda which is being registered as the connector.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains information about the configuration of the connector being registered.',
          ),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
