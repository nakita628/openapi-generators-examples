import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        api_key: z.string().exactOptional(),
        field: z.enum([
          'make',
          'model',
          'trim',
          'body_type',
          'body_subtype',
          'vehicle_type',
          'transmission',
          'drivetrain',
          'fuel_type',
          'engine',
          'engine_size',
          'engine_block',
        ]),
        input: z.string(),
        year: z.string().min(4).exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        trim: z.string().exactOptional(),
        body_type: z.string().exactOptional(),
        body_subtype: z.string().exactOptional(),
        vehicle_type: z.string().exactOptional(),
        transmission: z.string().exactOptional(),
        drivetrain: z.string().exactOptional(),
        fuel_type: z.string().exactOptional(),
        engine: z.string().exactOptional(),
        engine_size: z.string().exactOptional(),
        engine_block: z.string().exactOptional(),
        ignore_case: z.stringbool().default(true).exactOptional(),
        facet_min_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        api_key: z.string().exactOptional(),
        field: z.string(),
        year: z.string().min(4).exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        trim: z.string().exactOptional(),
        body_type: z.string().exactOptional(),
        body_subtype: z.string().exactOptional(),
        vehicle_type: z.string().exactOptional(),
        transmission: z.string().exactOptional(),
        drivetrain: z.string().exactOptional(),
        fuel_type: z.string().exactOptional(),
        engine: z.string().exactOptional(),
        engine_size: z.string().exactOptional(),
        engine_block: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
