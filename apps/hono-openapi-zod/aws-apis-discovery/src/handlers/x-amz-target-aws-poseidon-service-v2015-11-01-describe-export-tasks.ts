import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthorizationErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  DescribeExportTasksResponseSchema,
  DescribeExportTasksRequestSchema,
} from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeExportTasksHandler = new Hono().post(
  '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportTasks',
  describeRoute({
    operationId: 'DescribeExportTasks',
    description:
      'Retrieve status of one or more export tasks. You can retrieve the status of up to 100 export tasks.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeExportTasksResponseSchema) } },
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
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '483': {
        description: 'ServerInternalErrorException',
        content: { 'application/json': { schema: resolver(ServerInternalErrorExceptionSchema) } },
      },
      '484': {
        description: 'HomeRegionNotSetException',
        content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeExportTasks'),
    }),
  ),
  validator('json', DescribeExportTasksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
