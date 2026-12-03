import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      startDate: z.iso
        .date()
        .meta({ examples: ['2023-02-23'] })
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(30),
        )
        .default(10)
        .meta({ examples: [15] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
