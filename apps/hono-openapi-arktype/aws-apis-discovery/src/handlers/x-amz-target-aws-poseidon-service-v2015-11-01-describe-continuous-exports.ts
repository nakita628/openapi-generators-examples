import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuthorizationErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeContinuousExportsResponseSchema,
  DescribeContinuousExportsRequestSchema,
  OperationNotPermittedExceptionSchema,
} from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeContinuousExportsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeContinuousExports',
    describeRoute({
      operationId: 'DescribeContinuousExports',
      description:
        'Lists exports as specified by ID. All continuous exports associated with your user account can be listed if you call <code>DescribeContinuousExports</code> as is without passing any parameters.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeContinuousExportsResponseSchema) },
          },
        },
        '480': {
          description: 'AuthorizationErrorException',
          content: { 'application/json': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '483': {
          description: 'ServerInternalErrorException',
          content: { 'application/json': { schema: resolver(ServerInternalErrorExceptionSchema) } },
        },
        '484': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '485': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '486': {
          description: 'HomeRegionNotSetException',
          content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'AWSPoseidonService_V2015_11_01.DescribeContinuousExports'",
      }),
    ),
    validator('json', DescribeContinuousExportsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
