import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpecsAutoCompleteResponseSchema } from '../components'

const t = initTRPC.create()

export const specsRouter = t.router({
  getSpecsCarAutoComplete: t.procedure
    .input(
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
        'ignore_case?': 'boolean',
        'facet_min_count?': 'number',
      }),
    )
    .output(SpecsAutoCompleteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecsCarTerms: t.procedure
    .input(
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
    )
    .output(SpecsAutoCompleteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
