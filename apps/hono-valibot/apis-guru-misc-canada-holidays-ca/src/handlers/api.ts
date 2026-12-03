import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get('/api/v1', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/holidays',
    sValidator(
      'query',
      v.object({
        year: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2016),
              v.maxValue(2029),
            ),
            '2023',
          ),
          v.metadata({ default: 2023 }),
        ),
        federal: v.optional(v.picklist(['1', '0', 'true', 'false'])),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/holidays/:holidayId',
    sValidator(
      'param',
      v.object({
        holidayId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 32 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(32),
          ),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        year: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2016),
              v.maxValue(2029),
            ),
            '2023',
          ),
          v.metadata({ default: 2023 }),
        ),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces',
    sValidator(
      'query',
      v.object({
        year: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2016),
              v.maxValue(2029),
            ),
            '2023',
          ),
          v.metadata({ default: 2023 }),
        ),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/provinces/:provinceId',
    sValidator(
      'param',
      v.object({
        provinceId: v.pipe(
          v.picklist([
            'AB',
            'BC',
            'MB',
            'NB',
            'NL',
            'NS',
            'NT',
            'NU',
            'ON',
            'PE',
            'QC',
            'SK',
            'YT',
          ]),
          v.metadata({ examples: ['MB'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        year: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2016, maximum: 2029 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2016),
              v.maxValue(2029),
            ),
            '2023',
          ),
          v.metadata({ default: 2023 }),
        ),
        optional: v.optional(v.picklist(['1', '0', 'true', 'false']), 'false'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/spec', (c) => { throw new Error('Not implemented') })
