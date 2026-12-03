import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BaseIndexResponseSchema, ErrorSchema, PersonaSchema } from '../components'

export const personasHandler = new Hono()
  .get(
    '/personas',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  BaseIndexResponseSchema,
                  v.partial(v.object({ items: v.array(PersonaSchema) })),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.intersect([
                  BaseIndexResponseSchema,
                  v.partial(v.object({ items: v.array(PersonaSchema) })),
                ]),
              ),
            },
          },
          description: 'The personas',
        },
      },
      summary: 'Get Personas',
      tags: ['Persona'],
    }),
    validator(
      'query',
      v.object({
        name: v.optional(v.string()),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/personas/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PersonaSchema) },
            'application/xml': { schema: resolver(PersonaSchema) },
          },
          description: 'The Persona',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Persona not found',
        },
      },
      summary: 'Get Persona by id',
      tags: ['Persona'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
