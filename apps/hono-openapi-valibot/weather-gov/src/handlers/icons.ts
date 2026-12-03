import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ set: v.string(), timeOfDay: v.string(), first: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          size: v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(500),
            ),
          ]),
          fontsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(24),
          ),
        }),
      ),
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
      v.object({ set: v.string(), timeOfDay: v.string(), first: v.string(), second: v.string() }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          size: v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(500),
            ),
          ]),
          fontsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(24),
          ),
        }),
      ),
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
                v.strictObject({
                  '@context': v.optional(JsonLdContextSchema),
                  icons: v.record(v.string(), v.strictObject({ description: v.string() })),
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
