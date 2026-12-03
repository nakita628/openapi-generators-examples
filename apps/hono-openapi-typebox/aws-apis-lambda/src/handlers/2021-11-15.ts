import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServiceExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceConflictExceptionSchema,
  TooManyRequestsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestContentExceptionSchema,
  RequestTooLargeExceptionSchema,
  UnsupportedMediaTypeExceptionSchema,
  EC2UnexpectedExceptionSchema,
  SubnetIPAddressLimitReachedExceptionSchema,
  ENILimitReachedExceptionSchema,
  EFSMountConnectivityExceptionSchema,
  EFSMountFailureExceptionSchema,
  EFSMountTimeoutExceptionSchema,
  EFSIOExceptionSchema,
  SnapStartExceptionSchema,
  SnapStartTimeoutExceptionSchema,
  SnapStartNotReadyExceptionSchema,
  EC2ThrottledExceptionSchema,
  EC2AccessDeniedExceptionSchema,
  InvalidSubnetIDExceptionSchema,
  InvalidSecurityGroupIDExceptionSchema,
  InvalidZipFileExceptionSchema,
  KMSDisabledExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KMSAccessDeniedExceptionSchema,
  KMSNotFoundExceptionSchema,
  InvalidRuntimeExceptionSchema,
  ResourceNotReadyExceptionSchema,
  RecursiveInvocationExceptionSchema,
  InvokeWithResponseStreamResponseSchema,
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

export const _20211115Handler = new Hono().post(
  '/2021-11-15/functions/:FunctionName/response-streaming-invocations',
  describeRoute({
    operationId: 'InvokeWithResponseStream',
    description:
      '<p>Configure your Lambda functions to stream response payloads back to clients. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-response-streaming.html">Configuring a Lambda function to stream responses</a>.</p> <p>This operation requires permission for the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/list_awslambda.html">lambda:InvokeFunction</a> action. For details on how to set up permissions for cross-account invocations, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html#permissions-resource-xaccountinvoke">Granting function access to other accounts</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvokeWithResponseStreamResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRequestContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestContentExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RequestTooLargeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RequestTooLargeExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedMediaTypeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedMediaTypeExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'EC2UnexpectedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EC2UnexpectedExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'SubnetIPAddressLimitReachedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SubnetIPAddressLimitReachedExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ENILimitReachedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ENILimitReachedExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'EFSMountConnectivityException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EFSMountConnectivityExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'EFSMountFailureException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EFSMountFailureExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'EFSMountTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EFSMountTimeoutExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'EFSIOException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EFSIOExceptionSchema)) },
        },
      },
      '494': {
        description: 'SnapStartException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SnapStartExceptionSchema)) },
        },
      },
      '495': {
        description: 'SnapStartTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SnapStartTimeoutExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'SnapStartNotReadyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SnapStartNotReadyExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'EC2ThrottledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EC2ThrottledExceptionSchema)) },
        },
      },
      '498': {
        description: 'EC2AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EC2AccessDeniedExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidSubnetIDException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSubnetIDExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidSecurityGroupIDException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidSecurityGroupIDExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'InvalidZipFileException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidZipFileExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'KMSDisabledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSDisabledExceptionSchema)) },
        },
      },
      '503': {
        description: 'KMSInvalidStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KMSInvalidStateExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'KMSAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KMSAccessDeniedExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'KMSNotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(KMSNotFoundExceptionSchema)) },
        },
      },
      '506': {
        description: 'InvalidRuntimeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRuntimeExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'ResourceConflictException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceConflictExceptionSchema)),
          },
        },
      },
      '508': {
        description: 'ResourceNotReadyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotReadyExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'RecursiveInvocationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RecursiveInvocationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        FunctionName: Type.String({
          pattern:
            '(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\\d{1}:)?(\\d{12}:)?(function:)?([a-zA-Z0-9-_\\.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?',
          minLength: 1,
          maxLength: 170,
        }),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        Qualifier: Type.Optional(
          Type.String({ pattern: '(|[a-zA-Z0-9$_-]+)', minLength: 1, maxLength: 128 }),
        ),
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
        'x-amz-invocation-type': Type.Optional(
          Type.Union([Type.Literal('RequestResponse'), Type.Literal('DryRun')]),
        ),
        'x-amz-log-type': Type.Optional(Type.Union([Type.Literal('None'), Type.Literal('Tail')])),
        'x-amz-client-context': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        Payload: Type.Optional(
          Type.String({
            description:
              '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
