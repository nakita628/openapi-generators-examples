import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  TestAuthorizationResponseSchema,
  AuthInfoSchema,
  PolicyNameSchema,
} from '../components'

export const testAuthorizationHandler = new Hono().post(
  '/test-authorization',
  describeRoute({
    operationId: 'TestAuthorization',
    description:
      '<p>Tests if a specified principal is authorized to perform an IoT action on a specified resource. Use this to test and debug the authorization behavior of devices that connect to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TestAuthorization</a> action.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TestAuthorizationResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '484': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '485': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '486': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator('query', z.object({ clientId: z.string().exactOptional() })),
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
  validator(
    'json',
    z.object({
      principal: z
        .string()
        .meta({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        })
        .exactOptional(),
      cognitoIdentityPoolId: z
        .string()
        .meta({ description: 'The Cognito identity pool ID.' })
        .exactOptional(),
      authInfos: z
        .array(AuthInfoSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
        }),
      policyNamesToAdd: z
        .array(PolicyNameSchema)
        .meta({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        })
        .exactOptional(),
      policyNamesToSkip: z
        .array(PolicyNameSchema)
        .meta({
          description:
            'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
