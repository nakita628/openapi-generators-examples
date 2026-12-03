import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AquiferDemandSchema,
  AquiferMaterialSchema,
  AquiferProductivitySchema,
  AquiferSubtypeSchema,
  AquiferVulnerabilitySchema,
  QualityConcernSchema,
  WaterUseSchema,
} from '../components'

export const aquiferCodesHandler = new Hono()
  .get(
    '/aquifer-codes/demand/',
    describeRoute({
      description: 'return a list of aquifer demand codes',
      operationId: 'aquifer-codes_demand_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(AquiferDemandSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifer-codes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifer-codes/materials/',
    describeRoute({
      description: 'return a list of aquifer material codes',
      operationId: 'aquifer-codes_materials_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(AquiferMaterialSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifer-codes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifer-codes/productivity/',
    describeRoute({
      description: 'return a list of aquifer productivity codes',
      operationId: 'aquifer-codes_productivity_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(AquiferProductivitySchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifer-codes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifer-codes/quality-concerns/',
    describeRoute({
      description: 'return a list of quality concern codes',
      operationId: 'aquifer-codes_quality-concerns_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(QualityConcernSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifer-codes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifer-codes/subtypes/',
    describeRoute({
      description: 'return a list of aquifer subtype codes',
      operationId: 'aquifer-codes_subtypes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(AquiferSubtypeSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifer-codes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifer-codes/vulnerability/',
    describeRoute({
      description: 'return a list of aquifer vulnerability codes',
      operationId: 'aquifer-codes_vulnerability_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(AquiferVulnerabilitySchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifer-codes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifer-codes/water-use/',
    describeRoute({
      description: 'return a list of water use codes',
      operationId: 'aquifer-codes_water-use_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(WaterUseSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifer-codes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
