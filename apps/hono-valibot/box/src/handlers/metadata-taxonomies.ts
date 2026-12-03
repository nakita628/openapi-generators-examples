import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MetadataTaxonomyLevelSchema } from '../components'

export const metadataTaxonomiesHandler = new Hono()
  .post(
    '/metadata_taxonomies',
    sValidator(
      'json',
      v.object({
        key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            ),
            v.metadata({ examples: ['geography'] }),
          ),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
        namespace: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The namespace of the metadata taxonomy to create.'),
          v.metadata({ examples: ['enterprise_123456'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    sValidator(
      'json',
      v.object({
        displayName: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('The display name of the taxonomy.'),
          v.metadata({ examples: ['Geography'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.array(MetadataTaxonomyLevelSchema),
        v.description('An array of metadata taxonomy levels to be created.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        taxonomy_key: v.string(),
        level_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    sValidator(
      'json',
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy level.'),
          v.metadata({ examples: ['France'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the taxonomy level.'),
            v.metadata({ examples: ['French Republic'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          level: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          parent: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ancestor: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          query: v.string(),
          'include-total-result-count': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          marker: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator('param', v.object({ namespace: v.string(), taxonomy_key: v.string() })),
    sValidator(
      'json',
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The display name of the taxonomy node.'),
          v.metadata({ examples: ['France'] }),
        ),
        level: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The level of the taxonomy node.'),
          v.metadata({ examples: [1] }),
        ),
        parentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            ),
            v.metadata({ examples: ['99df4513-7102-4896-8228-94635ee9d330'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      v.object({ namespace: v.string(), taxonomy_key: v.string(), node_id: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          displayName: v.pipe(
            v.string(),
            v.description('The display name of the taxonomy node.'),
            v.metadata({ examples: ['France'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
