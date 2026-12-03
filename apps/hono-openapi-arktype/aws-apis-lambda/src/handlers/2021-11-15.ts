import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(InvokeWithResponseStreamResponseSchema) },
        },
      },
      '480': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestContentException',
        content: { 'application/json': { schema: resolver(InvalidRequestContentExceptionSchema) } },
      },
      '483': {
        description: 'RequestTooLargeException',
        content: { 'application/json': { schema: resolver(RequestTooLargeExceptionSchema) } },
      },
      '484': {
        description: 'UnsupportedMediaTypeException',
        content: { 'application/json': { schema: resolver(UnsupportedMediaTypeExceptionSchema) } },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '486': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '487': {
        description: 'EC2UnexpectedException',
        content: { 'application/json': { schema: resolver(EC2UnexpectedExceptionSchema) } },
      },
      '488': {
        description: 'SubnetIPAddressLimitReachedException',
        content: {
          'application/json': { schema: resolver(SubnetIPAddressLimitReachedExceptionSchema) },
        },
      },
      '489': {
        description: 'ENILimitReachedException',
        content: { 'application/json': { schema: resolver(ENILimitReachedExceptionSchema) } },
      },
      '490': {
        description: 'EFSMountConnectivityException',
        content: { 'application/json': { schema: resolver(EFSMountConnectivityExceptionSchema) } },
      },
      '491': {
        description: 'EFSMountFailureException',
        content: { 'application/json': { schema: resolver(EFSMountFailureExceptionSchema) } },
      },
      '492': {
        description: 'EFSMountTimeoutException',
        content: { 'application/json': { schema: resolver(EFSMountTimeoutExceptionSchema) } },
      },
      '493': {
        description: 'EFSIOException',
        content: { 'application/json': { schema: resolver(EFSIOExceptionSchema) } },
      },
      '494': {
        description: 'SnapStartException',
        content: { 'application/json': { schema: resolver(SnapStartExceptionSchema) } },
      },
      '495': {
        description: 'SnapStartTimeoutException',
        content: { 'application/json': { schema: resolver(SnapStartTimeoutExceptionSchema) } },
      },
      '496': {
        description: 'SnapStartNotReadyException',
        content: { 'application/json': { schema: resolver(SnapStartNotReadyExceptionSchema) } },
      },
      '497': {
        description: 'EC2ThrottledException',
        content: { 'application/json': { schema: resolver(EC2ThrottledExceptionSchema) } },
      },
      '498': {
        description: 'EC2AccessDeniedException',
        content: { 'application/json': { schema: resolver(EC2AccessDeniedExceptionSchema) } },
      },
      '499': {
        description: 'InvalidSubnetIDException',
        content: { 'application/json': { schema: resolver(InvalidSubnetIDExceptionSchema) } },
      },
      '500': {
        description: 'InvalidSecurityGroupIDException',
        content: {
          'application/json': { schema: resolver(InvalidSecurityGroupIDExceptionSchema) },
        },
      },
      '501': {
        description: 'InvalidZipFileException',
        content: { 'application/json': { schema: resolver(InvalidZipFileExceptionSchema) } },
      },
      '502': {
        description: 'KMSDisabledException',
        content: { 'application/json': { schema: resolver(KMSDisabledExceptionSchema) } },
      },
      '503': {
        description: 'KMSInvalidStateException',
        content: { 'application/json': { schema: resolver(KMSInvalidStateExceptionSchema) } },
      },
      '504': {
        description: 'KMSAccessDeniedException',
        content: { 'application/json': { schema: resolver(KMSAccessDeniedExceptionSchema) } },
      },
      '505': {
        description: 'KMSNotFoundException',
        content: { 'application/json': { schema: resolver(KMSNotFoundExceptionSchema) } },
      },
      '506': {
        description: 'InvalidRuntimeException',
        content: { 'application/json': { schema: resolver(InvalidRuntimeExceptionSchema) } },
      },
      '507': {
        description: 'ResourceConflictException',
        content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
      },
      '508': {
        description: 'ResourceNotReadyException',
        content: { 'application/json': { schema: resolver(ResourceNotReadyExceptionSchema) } },
      },
      '509': {
        description: 'RecursiveInvocationException',
        content: { 'application/json': { schema: resolver(RecursiveInvocationExceptionSchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      FunctionName: type('string')
        .and(
          /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
    }),
  ),
  validator(
    'query',
    type({
      'Qualifier?': type('string')
        .and(/(|[a-zA-Z0-9$_-]+)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  ),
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
      'x-amz-invocation-type?': "'RequestResponse' | 'DryRun'",
      'x-amz-log-type?': "'None' | 'Tail'",
      'x-amz-client-context?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'Payload?': type('string').describe(
        '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
