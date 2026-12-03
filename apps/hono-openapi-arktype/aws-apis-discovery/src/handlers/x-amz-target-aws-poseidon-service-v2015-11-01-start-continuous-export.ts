import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuthorizationErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StartContinuousExportResponseSchema,
  StartContinuousExportRequestSchema,
  ConflictErrorExceptionSchema,
  ResourceInUseExceptionSchema,
} from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101StartContinuousExportHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
  describeRoute({
    operationId: 'StartContinuousExport',
    description: "Start the continuous flow of agent's discovered data into Amazon Athena.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartContinuousExportResponseSchema) } },
      },
      '480': {
        description: 'ConflictErrorException',
        content: { 'application/json': { schema: resolver(ConflictErrorExceptionSchema) } },
      },
      '481': {
        description: 'AuthorizationErrorException',
        content: { 'application/json': { schema: resolver(AuthorizationErrorExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '484': {
        description: 'ServerInternalErrorException',
        content: { 'application/json': { schema: resolver(ServerInternalErrorExceptionSchema) } },
      },
      '485': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '486': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '487': {
        description: 'HomeRegionNotSetException',
        content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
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
      'x-amz-target': "'AWSPoseidonService_V2015_11_01.StartContinuousExport'",
    }),
  ),
  validator('json', StartContinuousExportRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
