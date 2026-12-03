import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PersonDetailsSchema, CreditCastSchema, CreditCrewSchema } from '../components'

export const personHandler = new Hono()
  .get(
    '/person/:personId',
    describeRoute({
      summary: 'Get person details',
      description: 'Returns person details based on provided personId in a JSON object.',
      tags: ['person'],
      responses: {
        '200': {
          description: 'Returned person',
          content: { 'application/json': { schema: resolver(PersonDetailsSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        personId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [287] }),
      }),
    ),
    validator(
      'query',
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/person/:personId/combined_credits',
    describeRoute({
      summary: 'Get combined credits',
      description:
        "Returns the person's combined credits based on the provided personId in a JSON object.",
      tags: ['person'],
      responses: {
        '200': {
          description: 'Returned combined credits',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  cast: z.array(CreditCastSchema).exactOptional(),
                  crew: z.array(CreditCrewSchema).exactOptional(),
                  id: z.number().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        personId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [287] }),
      }),
    ),
    validator(
      'query',
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
