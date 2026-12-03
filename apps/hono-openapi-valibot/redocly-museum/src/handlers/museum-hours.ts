import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MuseumHoursSchema, BadRequestResponse, NotFoundResponse } from '../components'

export const museumHoursHandler = new Hono().get(
  '/museum-hours',
  describeRoute({
    summary: 'Get museum hours',
    description: 'Get upcoming museum operating hours.',
    operationId: 'getMuseumHours',
    tags: ['Operations'],
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(MuseumHoursSchema),
            examples: {
              default_example: { $ref: '#/components/examples/GetMuseumHoursResponseExample' },
            },
          },
        },
      },
      '400': BadRequestResponse,
      '404': NotFoundResponse,
    },
  }),
  validator(
    'query',
    v.object({
      startDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2023-02-23'] }),
        ),
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ examples: [2], default: 1 }),
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 30 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(30),
          ),
          '10',
        ),
        v.metadata({ examples: [15], default: 10 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
