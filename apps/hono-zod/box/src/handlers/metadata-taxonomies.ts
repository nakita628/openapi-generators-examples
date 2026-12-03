import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MetadataTaxonomyLevelSchema } from '../components'

export const metadataTaxonomiesHandler = new Hono()
  .post(
    '/metadata_taxonomies',
    sValidator(
      'json',
      z.object({
        key: z
          .string()
          .max(256)
          .meta({
            description:
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            examples: ['geography'],
          })
          .exactOptional(),
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the taxonomy.', examples: ['Geography'] }),
        namespace: z
          .string()
          .max(4096)
          .meta({
            description: 'The namespace of the metadata taxonomy to create.',
            examples: ['enterprise_123456'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .max(4096)
          .meta({ description: 'The display name of the taxonomy.', examples: ['Geography'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    sValidator(
      'json',
      z
        .array(MetadataTaxonomyLevelSchema)
        .meta({ description: 'An array of metadata taxonomy levels to be created.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        taxonomy_key: z.string(),
        level_index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy level.', examples: ['France'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy level.', examples: ['France'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    sValidator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        parent: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ancestor: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        'include-total-result-count': z.stringbool().exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator('param', z.object({ namespace: z.string(), taxonomy_key: z.string() })),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy node.', examples: ['France'] }),
        level: z.int().meta({ description: 'The level of the taxonomy node.', examples: [1] }),
        parentId: z
          .string()
          .meta({
            description:
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            examples: ['99df4513-7102-4896-8228-94635ee9d330'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      z.object({ namespace: z.string(), taxonomy_key: z.string(), node_id: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        displayName: z
          .string()
          .meta({ description: 'The display name of the taxonomy node.', examples: ['France'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
