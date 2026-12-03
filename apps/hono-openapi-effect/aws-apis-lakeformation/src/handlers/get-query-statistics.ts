import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetQueryStatisticsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'StatisticsNotReadyYetException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StatisticsNotReadyYetExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ExpiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ExpiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ThrottledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottledExceptionSchema)),
          },
        },
      },
    },
  }),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        QueryId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 36, {
            expected: 'a string of 36 characters',
          }),
        ).annotate({ description: 'The ID of the plan query operation.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
