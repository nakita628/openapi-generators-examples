import { t, type UnwrapSchema } from 'elysia'
import { MetadataTaxonomyLevelSchema } from '../../components/schemas'

export const MetadataTaxonomiesModel = {
  post_metadata_taxonomiesBody: t.Object({
    key: t.Optional(
      t.String({
        maxLength: 256,
        example: 'geography',
        description:
          'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
      }),
    ),
    displayName: t.String({
      maxLength: 4096,
      example: 'Geography',
      description: 'The display name of the taxonomy.',
    }),
    namespace: t.String({
      maxLength: 4096,
      example: 'enterprise_123456',
      description: 'The namespace of the metadata taxonomy to create.',
    }),
  }),
  get_metadata_taxonomies_idParams: t.Object({ namespace: t.String() }),
  get_metadata_taxonomies_idQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_metadata_taxonomies_id_idParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  delete_metadata_taxonomies_id_idParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  patch_metadata_taxonomies_id_idParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  patch_metadata_taxonomies_id_idBody: t.Object({
    displayName: t.String({
      maxLength: 4096,
      example: 'Geography',
      description: 'The display name of the taxonomy.',
    }),
  }),
  post_metadata_taxonomies_id_id_levelsParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  post_metadata_taxonomies_id_id_levelsBody: t.Array(MetadataTaxonomyLevelSchema, {
    description: 'An array of metadata taxonomy levels to be created.',
  }),
  patch_metadata_taxonomies_id_id_levels_idParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
    level_index: t.Integer({ maximum: 9007199254740991 }),
  }),
  patch_metadata_taxonomies_id_id_levels_idBody: t.Object({
    displayName: t.String({
      example: 'France',
      description: 'The display name of the taxonomy level.',
    }),
    description: t.Optional(
      t.String({
        example: 'French Republic',
        description: 'The description of the taxonomy level.',
      }),
    ),
  }),
  postMetadataTaxonomiesIdIdLevelsAppendParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  postMetadataTaxonomiesIdIdLevelsAppendBody: t.Object({
    displayName: t.String({
      example: 'France',
      description: 'The display name of the taxonomy level.',
    }),
    description: t.Optional(
      t.String({
        example: 'French Republic',
        description: 'The description of the taxonomy level.',
      }),
    ),
  }),
  postMetadataTaxonomiesIdIdLevelsTrimParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  get_metadata_taxonomies_id_id_nodesParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  get_metadata_taxonomies_id_id_nodesQuery: t.Object({
    level: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    parent: t.Optional(t.Array(t.String())),
    ancestor: t.Optional(t.Array(t.String())),
    query: t.Optional(t.String()),
    'include-total-result-count': t.Optional(t.Boolean()),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_metadata_taxonomies_id_id_nodesParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
  }),
  post_metadata_taxonomies_id_id_nodesBody: t.Object({
    displayName: t.String({
      example: 'France',
      description: 'The display name of the taxonomy node.',
    }),
    level: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The level of the taxonomy node.',
    }),
    parentId: t.Optional(
      t.String({
        example: '99df4513-7102-4896-8228-94635ee9d330',
        description:
          'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
      }),
    ),
  }),
  get_metadata_taxonomies_id_id_nodes_idParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
    node_id: t.String(),
  }),
  delete_metadata_taxonomies_id_id_nodes_idParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
    node_id: t.String(),
  }),
  patch_metadata_taxonomies_id_id_nodes_idParams: t.Object({
    namespace: t.String(),
    taxonomy_key: t.String(),
    node_id: t.String(),
  }),
  patch_metadata_taxonomies_id_id_nodes_idBody: t.Object({
    displayName: t.Optional(
      t.String({ example: 'France', description: 'The display name of the taxonomy node.' }),
    ),
  }),
} as const

export type MetadataTaxonomiesModel = {
  [k in keyof typeof MetadataTaxonomiesModel]: UnwrapSchema<(typeof MetadataTaxonomiesModel)[k]>
}
