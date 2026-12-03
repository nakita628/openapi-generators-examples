import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  BaseIndexResponseSchema,
                  z.object({ items: z.array(PersonaSchema).exactOptional() }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.intersection(
                  BaseIndexResponseSchema,
                  z.object({ items: z.array(PersonaSchema).exactOptional() }),
                ),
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
      z.object({
        name: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(20)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
