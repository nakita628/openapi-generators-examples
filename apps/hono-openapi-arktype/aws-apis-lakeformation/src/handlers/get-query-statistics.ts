import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      QueryId: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the plan query operation.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
