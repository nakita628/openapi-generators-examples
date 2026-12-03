import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mobileOperatorNetworksHandler = new Hono().get(
  '/mobile_operator_networks',
  sValidator(
    'query',
    v.object({
      'page[number]': v.pipe(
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
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      'page[size]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      'filter[name][starts_with]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['AT'] }))),
      'filter[name][contains]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T&T'] }))),
      'filter[name][ends_with]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['T'] }))),
      'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
      'filter[mcc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['310'] }))),
      'filter[mnc]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['410'] }))),
      'filter[tadig]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['USACG'] }))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
