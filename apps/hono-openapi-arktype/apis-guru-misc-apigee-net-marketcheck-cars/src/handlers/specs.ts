import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, SpecsAutoCompleteResponseSchema } from '../components'

export const specsHandler = new Hono()
  .get(
    '/specs/car/auto-complete',
    describeRoute({
      description:
        'Auto-complete the inputs of your end users, not from active set but from taxonomy (decoder database)',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpecsAutoCompleteResponseSchema) } },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs based on taxonomy',
      tags: ['VIN Decoder API'],
    }),
    validator(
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
    describeRoute({
      description: 'Facets on taxonomy',
      operationId: 'getTaxonomyTerms',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpecsAutoCompleteResponseSchema) } },
          description: 'List of unique terms for specified fields',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'API for getting terms from taxonomy',
      tags: ['VIN Decoder API'],
    }),
    validator(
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
