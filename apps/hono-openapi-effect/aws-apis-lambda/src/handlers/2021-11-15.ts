import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(InvokeWithResponseStreamResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRequestContentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestContentExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RequestTooLargeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RequestTooLargeExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedMediaTypeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedMediaTypeExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'EC2UnexpectedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EC2UnexpectedExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'SubnetIPAddressLimitReachedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SubnetIPAddressLimitReachedExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ENILimitReachedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ENILimitReachedExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'EFSMountConnectivityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EFSMountConnectivityExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'EFSMountFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EFSMountFailureExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'EFSMountTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EFSMountTimeoutExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'EFSIOException',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(EFSIOExceptionSchema)) },
        },
      },
      '494': {
        description: 'SnapStartException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SnapStartExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'SnapStartTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SnapStartTimeoutExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'SnapStartNotReadyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SnapStartNotReadyExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'EC2ThrottledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EC2ThrottledExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'EC2AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EC2AccessDeniedExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidSubnetIDException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidSubnetIDExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidSecurityGroupIDException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidSecurityGroupIDExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'InvalidZipFileException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidZipFileExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'KMSDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSDisabledExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'KMSInvalidStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSInvalidStateExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'KMSAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSAccessDeniedExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'KMSNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSNotFoundExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'InvalidRuntimeException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRuntimeExceptionSchema)),
          },
        },
      },
      '507': {
        description: 'ResourceConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceConflictExceptionSchema)),
          },
        },
      },
      '508': {
        description: 'ResourceNotReadyException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotReadyExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'RecursiveInvocationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RecursiveInvocationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        FunctionName: Schema.String.check(
          Schema.isPattern(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 170, {
            expected: 'a string of at most 170 characters',
          }),
        ),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Qualifier: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/(|[a-zA-Z0-9$_-]+)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-invocation-type': Schema.optionalKey(Schema.Literals(['RequestResponse', 'DryRun'])),
        'x-amz-log-type': Schema.optionalKey(Schema.Literals(['None', 'Tail'])),
        'x-amz-client-context': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Payload: Schema.optionalKey(
          Schema.String.annotate({
            description:
              '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
