import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const specsHandler = new Hono()
  .get(
    '/specs/car/auto-complete',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        field:
          "'make' | 'model' | 'trim' | 'body_type' | 'body_subtype' | 'vehicle_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'engine' | 'engine_size' | 'engine_block'",
        input: 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'body_type?': 'string',
        'body_subtype?': 'string',
        'vehicle_type?': 'string',
        'transmission?': 'string',
        'drivetrain?': 'string',
        'fuel_type?': 'string',
        'engine?': 'string',
        'engine_size?': 'string',
        'engine_block?': 'string',
        'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'facet_min_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/car/terms',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        field: 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'body_type?': 'string',
        'body_subtype?': 'string',
        'vehicle_type?': 'string',
        'transmission?': 'string',
        'drivetrain?': 'string',
        'fuel_type?': 'string',
        'engine?': 'string',
        'engine_size?': 'string',
        'engine_block?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
