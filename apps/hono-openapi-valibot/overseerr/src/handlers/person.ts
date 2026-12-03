import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        personId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [287] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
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
                v.partial(
                  v.object({
                    cast: v.array(CreditCastSchema),
                    crew: v.array(CreditCrewSchema),
                    id: v.number(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        personId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [287] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
