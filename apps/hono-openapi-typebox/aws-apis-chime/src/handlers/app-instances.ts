import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  CreateAppInstanceResponseSchema,
  TagSchema,
  ConflictExceptionSchema,
  CreateAppInstanceAdminResponseSchema,
  DescribeAppInstanceResponseSchema,
  DescribeAppInstanceAdminResponseSchema,
  GetAppInstanceRetentionSettingsResponseSchema,
  GetAppInstanceStreamingConfigurationsResponseSchema,
  ListAppInstanceAdminsResponseSchema,
  ListAppInstancesResponseSchema,
  PutAppInstanceRetentionSettingsResponseSchema,
  ChannelRetentionSettingsSchema,
  PutAppInstanceStreamingConfigurationsResponseSchema,
  AppInstanceStreamingConfigurationSchema,
  UpdateAppInstanceResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const appInstancesHandler = new Hono()
  .get(
    '/app-instances',
    describeRoute({
      operationId: 'ListAppInstances',
      description:
        'Lists all Amazon Chime <code>AppInstance</code>s created under a single AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAppInstancesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'next-token': Type.Optional(
            Type.String({ pattern: '.*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app-instances',
    describeRoute({
      operationId: 'CreateAppInstance',
      description:
        'Creates an Amazon Chime SDK messaging <code>AppInstance</code> under an AWS account. Only SDK messaging customers use this API. <code>CreateAppInstance</code> supports idempotency behavior as described in the AWS API Standard.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAppInstanceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern:
              '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
            minLength: 1,
            maxLength: 256,
            description: 'The name of the <code>AppInstance</code>.',
          }),
          Metadata: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 0,
              maxLength: 1024,
              description:
                'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
            }),
          ),
          ClientRequestToken: Type.String({
            pattern: '[-_a-zA-Z0-9]*',
            minLength: 2,
            maxLength: 64,
            description: 'The <code>ClientRequestToken</code> of the <code>AppInstance</code>.',
          }),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 1,
              maxItems: 50,
              description: 'Tags assigned to the <code>AppInstance</code>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app-instances/:appInstanceArn/admins',
    describeRoute({
      operationId: 'ListAppInstanceAdmins',
      description: 'Returns a list of the administrators in the <code>AppInstance</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAppInstanceAdminsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'max-results': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'next-token': Type.Optional(
            Type.String({ pattern: '.*', minLength: 0, maxLength: 2048 }),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/app-instances/:appInstanceArn/admins',
    describeRoute({
      operationId: 'CreateAppInstanceAdmin',
      description:
        '<p>Promotes an <code>AppInstanceUser</code> to an <code>AppInstanceAdmin</code>. The promoted user can perform the following actions. </p> <ul> <li> <p> <code>ChannelModerator</code> actions across all channels in the <code>AppInstance</code>.</p> </li> <li> <p> <code>DeleteChannelMessage</code> actions.</p> </li> </ul> <p>Only an <code>AppInstanceUser</code> can be promoted to an <code>AppInstanceAdmin</code> role.</p>',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAppInstanceAdminResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AppInstanceAdminArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
            description: 'The ARN of the administrator of the current <code>AppInstance</code>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app-instances/:appInstanceArn',
    describeRoute({
      operationId: 'DescribeAppInstance',
      description: 'Returns the full details of an <code>AppInstance</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAppInstanceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app-instances/:appInstanceArn',
    describeRoute({
      operationId: 'UpdateAppInstance',
      description: 'Updates <code>AppInstance</code> metadata.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAppInstanceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.String({
            pattern:
              '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
            minLength: 1,
            maxLength: 256,
            description: 'The name that you want to change.',
          }),
          Metadata: Type.Optional(
            Type.String({
              pattern: '.*',
              minLength: 0,
              maxLength: 1024,
              description: 'The metadata that you want to change.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app-instances/:appInstanceArn',
    describeRoute({
      operationId: 'DeleteAppInstance',
      description: 'Deletes an <code>AppInstance</code> and all associated data asynchronously.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app-instances/:appInstanceArn/admins/:appInstanceAdminArn',
    describeRoute({
      operationId: 'DescribeAppInstanceAdmin',
      description: 'Returns the full details of an <code>AppInstanceAdmin</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeAppInstanceAdminResponseSchema)),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceAdminArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app-instances/:appInstanceArn/admins/:appInstanceAdminArn',
    describeRoute({
      operationId: 'DeleteAppInstanceAdmin',
      description:
        'Demotes an <code>AppInstanceAdmin</code> to an <code>AppInstanceUser</code>. This action does not delete the user.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceAdminArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app-instances/:appInstanceArn/streaming-configurations',
    describeRoute({
      operationId: 'GetAppInstanceStreamingConfigurations',
      description: 'Gets the streaming settings for an <code>AppInstance</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetAppInstanceStreamingConfigurationsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app-instances/:appInstanceArn/streaming-configurations',
    describeRoute({
      operationId: 'PutAppInstanceStreamingConfigurations',
      description: 'The data streaming configurations of an <code>AppInstance</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(PutAppInstanceStreamingConfigurationsResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '481': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '482': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AppInstanceStreamingConfigurations: Type.Array(AppInstanceStreamingConfigurationSchema, {
            minItems: 1,
            maxItems: 2,
            description: 'The streaming configurations set for an <code>AppInstance</code>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/app-instances/:appInstanceArn/streaming-configurations',
    describeRoute({
      operationId: 'DeleteAppInstanceStreamingConfigurations',
      description: 'Deletes the streaming configurations of an <code>AppInstance</code>.',
      responses: {
        '204': { description: 'Success' },
        '480': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '481': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '482': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/app-instances/:appInstanceArn/retention-settings',
    describeRoute({
      operationId: 'GetAppInstanceRetentionSettings',
      description: 'Gets the retention settings for an <code>AppInstance</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAppInstanceRetentionSettingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/app-instances/:appInstanceArn/retention-settings',
    describeRoute({
      operationId: 'PutAppInstanceRetentionSettings',
      description:
        'Sets the amount of time in days that a given <code>AppInstance</code> retains data.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PutAppInstanceRetentionSettingsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnauthorizedClientExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotFoundException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
          },
        },
        '482': {
          description: 'BadRequestException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
          },
        },
        '483': {
          description: 'ForbiddenException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottledClientException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ThrottledClientExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          appInstanceArn: Type.String({
            pattern:
              'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
            minLength: 5,
            maxLength: 1600,
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          AppInstanceRetentionSettings: Type.Object(
            {
              ChannelRetentionSettings: Type.Optional(
                Type.Intersect([
                  ChannelRetentionSettingsSchema,
                  Type.Any({
                    description: 'The length of time in days to retain the messages in a channel.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The details of the data-retention settings for an <code>AppInstance</code>.',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
