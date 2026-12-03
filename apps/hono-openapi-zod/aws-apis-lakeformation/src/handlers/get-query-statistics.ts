import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  AccessDeniedExceptionSchema,
  GetQueryStatisticsResponseSchema,
  StatisticsNotReadyYetExceptionSchema,
  ExpiredExceptionSchema,
  ThrottledExceptionSchema,
} from '../components'

export const getQueryStatisticsHandler = new Hono().post(
  '/GetQueryStatistics',
  describeRoute({
    operationId: 'GetQueryStatistics',
    description: 'Retrieves statistics on the planning and execution of a query.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetQueryStatisticsResponseSchema) } },
      },
      '480': {
        description: 'StatisticsNotReadyYetException',
        content: { 'application/json': { schema: resolver(StatisticsNotReadyYetExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '484': {
        description: 'ExpiredException',
        content: { 'application/json': { schema: resolver(ExpiredExceptionSchema) } },
      },
      '485': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      QueryId: z.string().length(36).meta({ description: 'The ID of the plan query operation.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
