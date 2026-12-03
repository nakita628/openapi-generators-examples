import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MetadataTaxonomyLevelSchema } from '../components'

export const metadataTaxonomiesHandler = new Hono()
  .post(
    '/metadata_taxonomies',
    sValidator(
      'json',
      type({
        'key?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
          ),
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The display name of the taxonomy.'),
        namespace: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The namespace of the metadata taxonomy to create.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    sValidator(
      'json',
      type({
        displayName: type('string')
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
          .describe('The display name of the taxonomy.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    sValidator(
      'json',
      type(MetadataTaxonomyLevelSchema)
        .array()
        .describe('An array of metadata taxonomy levels to be created.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    sValidator(
      'param',
      type({
        namespace: 'string',
        taxonomy_key: 'string',
        level_index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        displayName: type('string').describe('The display name of the taxonomy level.'),
        'description?': type('string').describe('The description of the taxonomy level.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    sValidator(
      'json',
      type({
        displayName: type('string').describe('The display name of the taxonomy level.'),
        'description?': type('string').describe('The description of the taxonomy level.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    sValidator(
      'query',
      type({
        'level?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'parent?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ancestor?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'query?': 'string',
        'include-total-result-count?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string' })),
    sValidator(
      'json',
      type({
        displayName: type('string').describe('The display name of the taxonomy node.'),
        level: type('number.integer').describe('The level of the taxonomy node.'),
        'parentId?': type('string').describe(
          'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator('param', type({ namespace: 'string', taxonomy_key: 'string', node_id: 'string' })),
    sValidator(
      'json',
      type({ 'displayName?': type('string').describe('The display name of the taxonomy node.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
