import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pointsHandler = new Hono()
  .get(
    '/points/:latitude,:longitude',
    sValidator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/radio',
    sValidator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/points/:latitude,:longitude/stations',
    sValidator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -90, maximum: 90, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-90),
          v.maxValue(90),
          v.multipleOf(0.0001),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -180, maximum: 180, multipleOf: 0.0001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-180),
          v.maxValue(180),
          v.multipleOf(0.0001),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
