import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EndpointGetAppsSchema, EndpointGetAppsIDSchema } from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      description: 'Fetch all Daniapps that are currently in production mode.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAppsSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['apps'],
    }),
    validator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:ID',
    describeRoute({
      description: 'Fetch an array of Daniapps that are currently in production mode.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAppsIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['apps'],
    }),
    validator(
      'param',
      v.object({
        ID: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
          ),
          v.maxLength(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
