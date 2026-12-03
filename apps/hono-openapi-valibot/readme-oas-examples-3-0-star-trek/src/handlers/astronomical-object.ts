import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
  ErrorSchema,
} from '../components'

export const astronomicalObjectHandler = new Hono()
  .get(
    '/astronomicalObject',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Retrival of a single astronomical object',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectFullResponseSchema) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', v.object({ uid: v.string(), apiKey: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/astronomicalObject/search',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Pagination over astronomical objects',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectBaseResponseSchema) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/astronomicalObject/search',
    describeRoute({
      tags: ['AstronomicalObject'],
      description: 'Searching astronomical objects',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(AstronomicalObjectBaseResponseSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort: v.string(),
          apiKey: v.string(),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Astronomical object name')),
          astronomicalObjectType: v.pipe(v.string(), v.description('Type of astronomical object')),
          locationUid: v.pipe(
            v.string(),
            v.description('Unique ID of astronomical object containing objects being searched'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
