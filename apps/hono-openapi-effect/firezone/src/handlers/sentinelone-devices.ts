import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SentinelOneDeviceResponseSchema,
  ProblemDetailsSchema,
  SentinelOneDeviceListResponseSchema,
} from '../components'

export const sentineloneDevicesHandler = new Hono()
  .get(
    '/sentinelone_devices',
    describeRoute({
      operationId: 'PortalAPI.SentinelOneDeviceController.index',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentinelOneDeviceListResponseSchema)),
            },
          },
          description: 'SentinelOne device response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'List synced SentinelOne devices',
      tags: ['SentinelOne Devices'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentinelone_devices/:sentinelone_agent',
    describeRoute({
      operationId: 'PortalAPI.SentinelOneDeviceController.show',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SentinelOneDeviceResponseSchema)),
            },
          },
          description: 'SentinelOne device response',
        },
        '400': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The request could not be processed.',
                status: 400,
                title: 'Bad Request',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'Authentication credentials were missing or invalid.',
                status: 401,
                title: 'Unauthorized',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'You do not have permission to perform this action.',
                status: 403,
                title: 'Forbidden',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/problem+json': {
              example: {
                detail: 'The requested resource could not be found.',
                status: 404,
                title: 'Not Found',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Not Found',
        },
        '429': {
          content: {
            'application/problem+json': {
              example: {
                detail:
                  'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
                status: 429,
                title: 'Too Many Requests',
                type: 'about:blank',
              },
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Show a synced SentinelOne device',
      tags: ['SentinelOne Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sentinelone_agent: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
