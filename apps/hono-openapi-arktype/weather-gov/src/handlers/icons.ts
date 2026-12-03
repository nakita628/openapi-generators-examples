import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ set: 'string', timeOfDay: 'string', first: 'string' })),
    validator(
      'query',
      type({
        'size?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'small' | 'medium' | 'large'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 10 & number.integer <= 500'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fontsize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 24'),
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
      type({ set: 'string', timeOfDay: 'string', first: 'string', second: 'string' }),
    ),
    validator(
      'query',
      type({
        'size?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'small' | 'medium' | 'large'"),
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 10 & number.integer <= 500'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fontsize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 24'),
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
                type({
                  '@context?': JsonLdContextSchema,
                  icons: type({ '[string]': type({ description: 'string', '+': 'reject' }) }),
                  '+': 'reject',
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
