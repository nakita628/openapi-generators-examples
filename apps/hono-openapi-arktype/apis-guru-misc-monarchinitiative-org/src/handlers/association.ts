import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationResultsSchema } from '../components'

export const associationHandler = new Hono()
  .get(
    '/association/between/:subject/:object',
    describeRoute({
      description:
        'Given two entities (e.g. a particular gene and a particular disease), if these two entities\nare connected (directly or indirectly), then return the association objects describing\nthe connection.',
      operationId: 'get_associations_between',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns associations connecting two entities',
      tags: ['association'],
    }),
    validator('param', type({ object: 'string', subject: 'string' })),
    validator(
      'query',
      type({
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'evidence?': 'string',
        'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_compact_associations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/find/:subject_category',
    describeRoute({
      operationId: 'get_association_by_subject_category_search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations for a given subject category',
      tags: ['association'],
    }),
    validator('param', type({ subject_category: 'string' })),
    validator(
      'query',
      type({
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'evidence?': 'string',
        'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_compact_associations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'subject_taxon?': 'string',
        'object_taxon?': 'string',
        'relation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/find/:subject_category/:object_category',
    describeRoute({
      operationId: 'get_association_by_subject_and_object_category_search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations between a given subject and object category',
      tags: ['association'],
    }),
    validator('param', type({ object_category: 'string', subject_category: 'string' })),
    validator(
      'query',
      type({
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'evidence?': 'string',
        'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_compact_associations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'subject?': 'string',
        'object?': 'string',
        'subject_taxon?': 'string',
        'object_taxon?': 'string',
        'relation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/from/:subject',
    describeRoute({
      operationId: 'get_associations_from',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations starting from a given subject (source)',
      tags: ['association'],
    }),
    validator('param', type({ subject: 'string' })),
    validator(
      'query',
      type({
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'evidence?': 'string',
        'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_compact_associations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'object_taxon?': 'string',
        'relation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/to/:object',
    describeRoute({
      operationId: 'get_associations_to',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations pointing to a given object (target)',
      tags: ['association'],
    }),
    validator('param', type({ object: 'string' })),
    validator(
      'query',
      type({
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'evidence?': 'string',
        'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_compact_associations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/type/:association_type',
    describeRoute({
      operationId: 'get_association_by_subject_and_assoc_type',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations of a given type',
      tags: ['association'],
    }),
    validator('param', type({ association_type: 'string' })),
    validator(
      'query',
      type({
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'evidence?': 'string',
        'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'use_compact_associations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'subject?': 'string',
        'object?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/:id',
    describeRoute({
      description:
        'An association connects, at a minimum, two things, designated subject and object,\nvia some relationship. Associations also include evidence, provenance etc.',
      operationId: 'get_association_object',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns the association with a given identifier',
      tags: ['association'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
