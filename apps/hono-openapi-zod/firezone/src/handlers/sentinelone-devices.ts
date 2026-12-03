import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(SentinelOneDeviceListResponseSchema) },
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sentinelone_devices/:sentinelone_agent',
    describeRoute({
      operationId: 'PortalAPI.SentinelOneDeviceController.show',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SentinelOneDeviceResponseSchema) } },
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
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
              schema: resolver(ProblemDetailsSchema),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Show a synced SentinelOne device',
      tags: ['SentinelOne Devices'],
    }),
    validator('param', z.object({ sentinelone_agent: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
