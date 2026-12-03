import { t, type UnwrapSchema } from 'elysia'

export const CollectionsModel = {
  collections_createBody: t.Object(
    {},
    {
      example: {
        data: { attributes: { title: 'An Excellent Collection Title' }, type: 'collections' },
      },
    },
  ),
  collections_detailParams: t.Object({ collection_id: t.String() }),
  collections_deleteParams: t.Object({ collection_id: t.String() }),
  collections_metadata_registrations_listParams: t.Object({ collection_id: t.String() }),
  collections_add_metadataParams: t.Object({ collection_id: t.String() }),
  collections_add_metadataBody: t.Object(
    {},
    {
      example: {
        'application/json': {
          data: {
            attributes: { guid: 'test0', subjects: '5fd228b7e64e1300aa99ee15', volume: 'test' },
            type: 'collected-metadata',
          },
        },
      },
    },
  ),
  collections_metadata_registrations_detailParams: t.Object({
    collection_id: t.String(),
    cgm_id: t.String(),
  }),
  collections_metadata_detailParams: t.Object({ collection_id: t.String(), cgm_id: t.String() }),
  collections_metadata_detailBody: t.Object(
    {},
    {
      example: {
        'application/json': {
          data: {
            attributes: { guid: 'test0', subjects: '5fd228b7e64e1300aa99ee15', volume: 'test' },
            type: 'collected-metadata',
          },
        },
      },
    },
  ),
  collections_metadata_deleteParams: t.Object({ collection_id: t.String(), cgm_id: t.String() }),
  collections_metadata_subjects_relationshipsParams: t.Object({
    collection_id: t.String(),
    cgm_id: t.String(),
  }),
  collections_metadata_subjects_relationships_updateParams: t.Object({
    collection_id: t.String(),
    cgm_id: t.String(),
  }),
  collections_metadata_subjects_relationships_updateBody: t.Object(
    {},
    {
      example: {
        'application/json': { data: { id: '5fd228b7e64e1300aa99ee15', type: 'subjects' } },
      },
    },
  ),
  collections_collected_metadataParams: t.Object({ collection_id: t.String(), cgm_id: t.String() }),
  collections_linked_nodes_listParams: t.Object({ collection_id: t.String() }),
  collections_linked_nodes_relationships_createParams: t.Object({ collection_id: t.String() }),
  collections_linked_nodes_relationshipsParams: t.Object({ collection_id: t.String() }),
  collections_linked_nodes_relationshipsBody: t.Object(
    {},
    {
      example: {
        data: [
          { id: 'guid0', type: 'linked_nodes' },
          { id: 'newid', type: 'linked_nodes' },
          { id: 'test2', type: 'linked_nodes' },
          { id: 'guid4', type: 'linked_nodes' },
        ],
      },
    },
  ),
  collections_linked_nodes_relationships_deleteParams: t.Object({ collection_id: t.String() }),
  collections_linked_nodes_relationships_deleteBody: t.Object(
    {},
    {
      example: {
        data: [
          { id: 'guid0', type: 'linked_nodes' },
          { id: 'newid', type: 'linked_nodes' },
          { id: 'test2', type: 'linked_nodes' },
          { id: 'guid4', type: 'linked_nodes' },
        ],
      },
    },
  ),
  collections_linked_preprints_listParams: t.Object({ collection_id: t.String() }),
  collections_linked_registrations_listParams: t.Object({ collection_id: t.String() }),
  collections_linked_registrations_relationships_createParams: t.Object({
    collection_id: t.String(),
  }),
  collections_linked_registrations_relationshipsParams: t.Object({ collection_id: t.String() }),
  collections_linked_registrations_relationshipsBody: t.Object(
    {},
    {
      example: {
        data: [
          { id: 'guid0', type: 'linked_registrations' },
          { id: 'newid', type: 'linked_registrations' },
          { id: 'test2', type: 'linked_registrations' },
          { id: 'guid4', type: 'linked_registrations' },
        ],
      },
    },
  ),
  collections_linked_registrations_relationships_deleteParams: t.Object({
    collection_id: t.String(),
  }),
  collections_linked_registrations_relationships_deleteBody: t.Object(
    {},
    {
      example: {
        data: [
          { id: 'guid0', type: 'linked_registrations' },
          { id: 'newid', type: 'linked_registrations' },
          { id: 'test2', type: 'linked_registrations' },
          { id: 'guid4', type: 'linked_registrations' },
        ],
      },
    },
  ),
} as const

export type CollectionsModel = {
  [k in keyof typeof CollectionsModel]: UnwrapSchema<(typeof CollectionsModel)[k]>
}
