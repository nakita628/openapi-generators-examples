import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConnectorProfilePropertiesSchema,
  ConnectorProfileCredentialsSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateConnectorProfileResponseSchema,
} from '../components'

export const updateConnectorProfileHandler = new Hono().post(
  '/update-connector-profile',
  describeRoute({
    operationId: 'UpdateConnectorProfile',
    description: ' Updates a given connector profile associated with your account. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateConnectorProfileResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '483': {
        description: 'ConnectorAuthenticationException',
        content: {
          'application/json': { schema: resolver(ConnectorAuthenticationExceptionSchema) },
        },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      connectorProfileName: v.pipe(
        v.pipe(v.string(), v.regex(/[\w\/!@#+=.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      ),
      connectionMode: v.pipe(
        v.picklist(['Public', 'Private']),
        v.description(' Indicates the connection mode and if it is public or private. '),
      ),
      connectorProfileConfig: v.pipe(
        v.partial(
          v.object({
            connectorProfileProperties: v.intersect([
              ConnectorProfilePropertiesSchema,
              v.pipe(
                v.any(),
                v.description(' The connector-specific properties of the profile configuration. '),
              ),
            ]),
            connectorProfileCredentials: v.intersect([
              ConnectorProfileCredentialsSchema,
              v.pipe(
                v.any(),
                v.description(' The connector-specific credentials required by each connector. '),
              ),
            ]),
          }),
        ),
        v.description(
          ' Defines the connector-specific configuration and credentials for the connector profile. ',
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
