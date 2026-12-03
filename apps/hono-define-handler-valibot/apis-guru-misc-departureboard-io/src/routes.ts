import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetArrivalsAndDeparturesByCRSCRSHandler = defineHandler({
  param: v.object({ CRS: v.pipe(v.string(), v.codePoints(3)) }),
  query: v.object({
    apiKey: v.string(),
    numServices: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    timeOffset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-239),
          v.maxValue(119),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeWindow: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
    serviceDetails: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    filterStation: v.optional(v.string()),
    filterType: v.optional(v.string()),
  }),
})

export const getGetArrivalsByCRSCRSHandler = defineHandler({
  param: v.object({ CRS: v.pipe(v.string(), v.codePoints(3)) }),
  query: v.object({
    apiKey: v.string(),
    numServices: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    timeOffset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-239),
          v.maxValue(119),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeWindow: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
    serviceDetails: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    filterStation: v.optional(v.string()),
  }),
})

export const getGetDeparturesByCRSCRSHandler = defineHandler({
  param: v.object({ CRS: v.pipe(v.string(), v.codePoints(3)) }),
  query: v.object({
    apiKey: v.string(),
    numServices: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    timeOffset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-239),
          v.maxValue(119),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeWindow: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
    serviceDetails: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    filterStation: v.optional(v.string()),
  }),
})

export const getGetFastestDeparturesByCRSCRSHandler = defineHandler({
  param: v.object({ CRS: v.pipe(v.string(), v.codePoints(3)) }),
  query: v.object({
    apiKey: v.string(),
    filterList: v.string(),
    timeOffset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-239),
          v.maxValue(119),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeWindow: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
    serviceDetails: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getGetNextDeparturesByCRSCRSHandler = defineHandler({
  param: v.object({ CRS: v.pipe(v.string(), v.codePoints(3)) }),
  query: v.object({
    apiKey: v.string(),
    filterList: v.string(),
    timeOffset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -239, maximum: 119 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-239),
          v.maxValue(119),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeWindow: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
    serviceDetails: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getGetServiceDetailsByIDServiceIDHandler = defineHandler({
  param: v.object({ serviceID: v.string() }),
  query: v.object({ apiKey: v.string() }),
})
