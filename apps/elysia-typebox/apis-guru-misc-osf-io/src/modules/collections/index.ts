import { Elysia, t } from 'elysia'
import { CollectionsModel } from './model'

export const collections = new Elysia()
  .get('/collections', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'List all Collections',
      description:
        'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_list',
    },
  })
  .post('/collections', ({ body }) => { throw new Error('Not implemented') }, {
    body: CollectionsModel.collections_createBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Create a Collection',
      description:
        'Retrieves a list collections, either public or related to the user\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n\nComments on private nodes are only visible to contributors and administrators on the parent node.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_create',
    },
  })
  .get('/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_detailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Retrieve a Collection',
      description:
        'Retrieves a collection, if the user has appropriate permissions.\n\n#### Permissions\nAnonymous users are able to see all public collections at this endpoint. Logged in users will only be able to see their own content.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_detail',
    },
  })
  .delete('/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_deleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Delete a Collection',
      description:
        'Deletes a collection, if the user has appropriate permissions.\n#### Permissions\nUsers must have write permissions on a collection in order to delete it\n#### Returns\nNothing is returned in the body',
      operationId: 'collections_delete',
    },
  })
  .get('/collections/:collection_id/collected_metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_metadata_registrations_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Retrieve a list of collected metadata for a collection',
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'collections_metadata_registrations_list',
    },
  })
  .post('/collections/:collection_id/collected_metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_add_metadataParams,
    body: CollectionsModel.collections_add_metadataBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Add Metadata or Subjects to a Entity in a Collection',
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_add_metadata',
    },
  })
  .get('/collections/:collection_id/collected_metadata/:cgm_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_metadata_registrations_detailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Retrieve Specific Metadata for a Collection',
      description:
        '\n#### Permissions\nIn order to view this metadata it must be public or a user must have read permissions for collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
      operationId: 'collections_metadata_registrations_detail',
    },
  })
  .post('/collections/:collection_id/collected_metadata/:cgm_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_metadata_detailParams,
    body: CollectionsModel.collections_metadata_detailBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Add Metadata or Subjects to an Entity in a Collection',
      description:
        'List of user created metadata for entities within a collection.\n#### Permissions\nTo edit this collection a user must have collections write permissions\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_metadata_detail',
    },
  })
  .delete('/collections/:collection_id/collected_metadata/:cgm_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_metadata_deleteParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Delete Collection Metadata from entitiy',
      description:
        '\n#### Permissions\nOnly a user with collection admin permissions can delete collected metadata\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_metadata_delete',
    },
  })
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CollectionsModel.collections_metadata_subjects_relationshipsParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Collections'],
        summary: 'Retrieve subject metadata for a specific piece of metadata in a collection',
        description:
          '\n#### Permissions\nThis is public for a logged out user when an entity is public.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
        operationId: 'collections_metadata_subjects_relationships',
      },
    },
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CollectionsModel.collections_metadata_subjects_relationships_updateParams,
      body: CollectionsModel.collections_metadata_subjects_relationships_updateBody,
      response: { 201: t.Void() },
      detail: {
        tags: ['Collections'],
        summary: 'Update subjects for a specific piece of metadata in a collection',
        description:
          '\n#### Permissions\nThis is editable for a user with a write permission for this collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
        operationId: 'collections_metadata_subjects_relationships_update',
      },
    },
  )
  .get('/collections/:collection_id/collected_metadata/:cgm_id/subjects', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_collected_metadataParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Retrieve subject data for a specific piece of metadata info for a collection',
      description:
        '\n#### Permissions\nIn order to view these subject it must be a public collection or a user must have read permissions for collection.\n\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error, other then permissions errors.',
      operationId: 'collections_collected_metadata',
    },
  })
  .get('/collections/:collection_id/linked_nodes', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_linked_nodes_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'List All Linked Nodes for a Collection',
      description:
        'List of all nodes linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_nodes_list',
    },
  })
  .get('/collections/:collection_id/linked_nodes/relationships', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_linked_nodes_relationships_createParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Give a Sparse List of Node Ids',
      description:
        'List of all the node ids linked to the given collection.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_nodes_relationships_create',
    },
  })
  .post('/collections/:collection_id/linked_nodes/relationships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_linked_nodes_relationshipsParams,
    body: CollectionsModel.collections_linked_nodes_relationshipsBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Link Nodes to Collection',
      description:
        'This endpoint allow users to a add a node to a collection by issuing a POST request.\n#### Permissions\nThis returns all public nodes associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_nodes_relationships',
    },
  })
  .delete('/collections/:collection_id/linked_nodes/relationships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_linked_nodes_relationships_deleteParams,
    body: CollectionsModel.collections_linked_nodes_relationships_deleteBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Remove Nodes From Collection',
      description:
        '\nThis removes associated nodes from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove nodes from this collection.\n#### Returns\nNothing in the response body.',
      operationId: 'collections_linked_nodes_relationships_delete',
    },
  })
  .get('/collections/:collection_id/linked_preprints', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_linked_preprints_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'List All Linked Preprints for a Collection',
      description:
        'List of all preprints linked to the given collection.\n#### Permissions\nThis returns all public preprints associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_preprints_list',
    },
  })
  .get('/collections/:collection_id/linked_registrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_linked_registrations_listParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'List All Linked Registrations for a Collection',
      description:
        'List of all registrations linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_registrations_list',
    },
  })
  .get('/collections/:collection_id/linked_registrations/relationships', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollectionsModel.collections_linked_registrations_relationships_createParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Collections'],
      summary: 'Give a Sparse List of Registrations Ids',
      description:
        'List of all the registration ids linked to the given collection.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of nodes ids.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
      operationId: 'collections_linked_registrations_relationships_create',
    },
  })
  .post(
    '/collections/:collection_id/linked_registrations/relationships',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CollectionsModel.collections_linked_registrations_relationshipsParams,
      body: CollectionsModel.collections_linked_registrations_relationshipsBody,
      response: { 201: t.Void() },
      detail: {
        tags: ['Collections'],
        summary: 'Link Registrations to Collection',
        description:
          'This endpoint allow users to a add a registration to a collection by issuing a POST request.\n#### Permissions\nThis returns all public registrations associated with this collection.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of comment objects. Each resource in the array is a separate comment object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).',
        operationId: 'collections_linked_registrations_relationships',
      },
    },
  )
  .delete(
    '/collections/:collection_id/linked_registrations/relationships',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CollectionsModel.collections_linked_registrations_relationships_deleteParams,
      body: CollectionsModel.collections_linked_registrations_relationships_deleteBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Collections'],
        summary: 'Remove Registrations From Collection',
        description:
          '\nThis removes associated registrations from a collection\n#### Permissions\nAny user with write permissions on this collection should be to remove registrations from this collection.\n#### Returns\nNothing in the response body.',
        operationId: 'collections_linked_registrations_relationships_delete',
      },
    },
  )
