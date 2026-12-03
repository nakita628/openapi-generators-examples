import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      application_id: v.optional(v.string()),
      has_application: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      country: v.optional(CountrySchema),
      pattern: v.optional(v.string()),
      search_pattern: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1, 2] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1), v.literal(2)]),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(100),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      index: v.pipe(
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
        v.metadata({ default: 1 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
