import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BinaryFileSchema, JsonLdContextSchema, ErrorResponse } from '../components'

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    describeRoute({
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'icons',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'image/png': { schema: resolver(BinaryFileSchema) } },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator('param', z.object({ set: z.string(), timeOfDay: z.string(), first: z.string() })),
    validator(
      'query',
      z.object({
        size: z
          .union([
            z.enum(['small', 'medium', 'large']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(10).max(500),
            ),
          ])
          .exactOptional(),
        fontsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(24),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/icons/:set/:timeOfDay/:first/:second',
    describeRoute({
      description: 'Returns a forecast icon. Icon services in API are deprecated.',
      operationId: 'iconsDualCondition',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'image/png': { schema: resolver(BinaryFileSchema) } },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    validator(
      'param',
      z.object({ set: z.string(), timeOfDay: z.string(), first: z.string(), second: z.string() }),
    ),
    validator(
      'query',
      z.object({
        size: z
          .union([
            z.enum(['small', 'medium', 'large']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(10).max(500),
            ),
          ])
          .exactOptional(),
        fontsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(24),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/icons',
    describeRoute({
      description:
        'Returns a list of icon codes and textual descriptions. Icon services in API are deprecated.',
      operationId: 'icons_summary',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': {
              schema: resolver(
                z.strictObject({
                  '@context': JsonLdContextSchema.exactOptional(),
                  icons: z.record(z.string(), z.strictObject({ description: z.string() })),
                }),
              ),
            },
          },
        },
        default: ErrorResponse,
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
