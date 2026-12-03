import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AuthorizationErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeExportConfigurationsResponseSchema,
  DescribeExportConfigurationsRequestSchema,
} from '../components'

export const xAmzTargetAwsPoseidonServiceV20151101DescribeExportConfigurationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    describeRoute({
      deprecated: true,
      operationId: 'DescribeExportConfigurations',
      description:
        ' <code>DescribeExportConfigurations</code> is deprecated. Use <a href="https://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeExportTasks.html">DescribeExportTasks</a>, instead.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeExportConfigurationsResponseSchema) },
          },
        },
        '480': {
          description: 'AuthorizationErrorException',
          content: { 'application/json': { schema: resolver(AuthorizationErrorExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'ServerInternalErrorException',
          content: { 'application/json': { schema: resolver(ServerInternalErrorExceptionSchema) } },
        },
        '485': {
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
        'x-amz-target': z.literal('AWSPoseidonService_V2015_11_01.DescribeExportConfigurations'),
      }),
    ),
    validator('json', DescribeExportConfigurationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
