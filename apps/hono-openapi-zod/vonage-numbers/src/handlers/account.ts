import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccountUnauthorizedSchema, CountrySchema, InboundNumbersSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account/numbers',
  describeRoute({
    description: 'Retrieve all the inbound numbers associated with your Vonage account.',
    operationId: 'getOwnedNumbers',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(InboundNumbersSchema) },
          'text/xml': { schema: resolver(InboundNumbersSchema) },
        },
        description: 'OK',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(AccountUnauthorizedSchema) },
          'text/xml': { schema: resolver(AccountUnauthorizedSchema) },
        },
        description: 'Unauthorized',
      },
    },
    summary: 'List the numbers you own',
  }),
  validator(
    'query',
    z.object({
      application_id: z.string().exactOptional(),
      has_application: z.stringbool().exactOptional(),
      country: CountrySchema.exactOptional(),
      pattern: z.string().exactOptional(),
      search_pattern: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2)]),
        )
        .default(0)
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(10)
        .exactOptional(),
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
