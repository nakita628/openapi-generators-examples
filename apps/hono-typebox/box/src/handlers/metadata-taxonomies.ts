import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MetadataTaxonomyLevelSchema } from '../components'

export const metadataTaxonomiesHandler = new Hono()
  .post(
    '/metadata_taxonomies',
    tbValidator(
      'json',
      Type.Object({
        key: Type.Optional(
          Type.String({
            maxLength: 256,
            description:
              'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
            examples: ['geography'],
          }),
        ),
        displayName: Type.String({
          maxLength: 4096,
          description: 'The display name of the taxonomy.',
          examples: ['Geography'],
        }),
        namespace: Type.String({
          maxLength: 4096,
          description: 'The namespace of the metadata taxonomy to create.',
          examples: ['enterprise_123456'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({
          maxLength: 4096,
          description: 'The display name of the taxonomy.',
          examples: ['Geography'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    tbValidator(
      'json',
      Type.Array(MetadataTaxonomyLevelSchema, {
        description: 'An array of metadata taxonomy levels to be created.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        taxonomy_key: Type.String(),
        level_index: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({
          description: 'The display name of the taxonomy level.',
          examples: ['France'],
        }),
        description: Type.Optional(
          Type.String({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({
          description: 'The display name of the taxonomy level.',
          examples: ['France'],
        }),
        description: Type.Optional(
          Type.String({
            description: 'The description of the taxonomy level.',
            examples: ['French Republic'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        level: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        parent: Type.Optional(Type.Array(Type.String())),
        ancestor: Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(Type.String()),
        'include-total-result-count': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    tbValidator('param', Type.Object({ namespace: Type.String(), taxonomy_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.String({
          description: 'The display name of the taxonomy node.',
          examples: ['France'],
        }),
        level: Type.Integer({ description: 'The level of the taxonomy node.', examples: [1] }),
        parentId: Type.Optional(
          Type.String({
            description:
              'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
            examples: ['99df4513-7102-4896-8228-94635ee9d330'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        taxonomy_key: Type.String(),
        node_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        taxonomy_key: Type.String(),
        node_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        taxonomy_key: Type.String(),
        node_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        displayName: Type.Optional(
          Type.String({
            description: 'The display name of the taxonomy node.',
            examples: ['France'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
