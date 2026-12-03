import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  MetadataTaxonomiesSchema,
  MetadataTaxonomySchema,
  MetadataTaxonomyAncestorSchema,
  MetadataTaxonomyLevelSchema,
  MetadataTaxonomyLevelsSchema,
  MetadataTaxonomyNodeSchema,
  MetadataTaxonomyNodesSchema,
} from '../../components/schemas'
import { MetadataTaxonomiesModel } from './model'

export const metadataTaxonomies = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    MetadataTaxonomies: MetadataTaxonomiesSchema,
    MetadataTaxonomy: MetadataTaxonomySchema,
    MetadataTaxonomyAncestor: MetadataTaxonomyAncestorSchema,
    MetadataTaxonomyLevel: MetadataTaxonomyLevelSchema,
    MetadataTaxonomyLevels: MetadataTaxonomyLevelsSchema,
    MetadataTaxonomyNode: MetadataTaxonomyNodeSchema,
    MetadataTaxonomyNodes: MetadataTaxonomyNodesSchema,
  })
  .post('/metadata_taxonomies', ({ body }) => { throw new Error('Not implemented') }, {
    body: MetadataTaxonomiesModel.post_metadata_taxonomiesBody,
    response: {
      201: 'MetadataTaxonomy',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Create metadata taxonomy',
      description: 'Creates a new metadata taxonomy that can be used in\nmetadata templates.',
      operationId: 'post_metadata_taxonomies',
    },
  })
  .get('/metadata_taxonomies/:namespace', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.get_metadata_taxonomies_idParams,
    query: MetadataTaxonomiesModel.get_metadata_taxonomies_idQuery,
    response: { 200: 'MetadataTaxonomies', 400: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Get metadata taxonomies for namespace',
      description: 'Used to retrieve all metadata taxonomies in a namespace.',
      operationId: 'get_metadata_taxonomies_id',
    },
  })
  .get('/metadata_taxonomies/:namespace/:taxonomy_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.get_metadata_taxonomies_id_idParams,
    response: {
      200: 'MetadataTaxonomy',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Get metadata taxonomy by taxonomy key',
      description: 'Used to retrieve a metadata taxonomy by taxonomy key.',
      operationId: 'get_metadata_taxonomies_id_id',
    },
  })
  .delete('/metadata_taxonomies/:namespace/:taxonomy_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.delete_metadata_taxonomies_id_idParams,
    response: {
      204: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Remove metadata taxonomy',
      description:
        'Delete a metadata taxonomy.\nThis deletion is permanent and cannot be reverted.',
      operationId: 'delete_metadata_taxonomies_id_id',
    },
  })
  .patch('/metadata_taxonomies/:namespace/:taxonomy_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.patch_metadata_taxonomies_id_idParams,
    body: MetadataTaxonomiesModel.patch_metadata_taxonomies_id_idBody,
    response: {
      200: 'MetadataTaxonomy',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Update metadata taxonomy',
      description: 'Updates an existing metadata taxonomy.',
      operationId: 'patch_metadata_taxonomies_id_id',
    },
  })
  .post('/metadata_taxonomies/:namespace/:taxonomy_key/levels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.post_metadata_taxonomies_id_id_levelsParams,
    body: MetadataTaxonomiesModel.post_metadata_taxonomies_id_id_levelsBody,
    response: {
      201: 'MetadataTaxonomyLevels',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Create metadata taxonomy levels',
      description: 'Creates new metadata taxonomy levels.',
      operationId: 'post_metadata_taxonomies_id_id_levels',
    },
  })
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: MetadataTaxonomiesModel.patch_metadata_taxonomies_id_id_levels_idParams,
      body: MetadataTaxonomiesModel.patch_metadata_taxonomies_id_id_levels_idBody,
      response: {
        200: 'MetadataTaxonomyLevel',
        400: 'ClientError',
        403: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Metadata taxonomies'],
        summary: 'Update metadata taxonomy level',
        description: 'Updates an existing metadata taxonomy level.',
        operationId: 'patch_metadata_taxonomies_id_id_levels_id',
      },
    },
  )
  .post('/metadata_taxonomies/:namespace/:taxonomy_key/levels:append', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.postMetadataTaxonomiesIdIdLevelsAppendParams,
    body: MetadataTaxonomiesModel.postMetadataTaxonomiesIdIdLevelsAppendBody,
    response: {
      201: 'MetadataTaxonomyLevels',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Add metadata taxonomy level',
      description:
        'Creates a new metadata taxonomy level and appends it to the existing levels.\nIf there are no levels defined yet, this will create the first level.',
      operationId: 'post_metadata_taxonomies_id_id_levels:append',
    },
  })
  .post('/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.postMetadataTaxonomiesIdIdLevelsTrimParams,
    response: {
      200: 'MetadataTaxonomyLevels',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Delete metadata taxonomy level',
      description: 'Deletes the last level of the metadata taxonomy.',
      operationId: 'post_metadata_taxonomies_id_id_levels:trim',
    },
  })
  .get('/metadata_taxonomies/:namespace/:taxonomy_key/nodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.get_metadata_taxonomies_id_id_nodesParams,
    query: MetadataTaxonomiesModel.get_metadata_taxonomies_id_id_nodesQuery,
    response: { 200: 'MetadataTaxonomyNodes', 400: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'List metadata taxonomy nodes',
      description:
        'Used to retrieve metadata taxonomy nodes based on the parameters specified. \nResults are sorted in lexicographic order unless a `query` parameter is passed. \nWith a `query` parameter specified, results are sorted in order of relevance.',
      operationId: 'get_metadata_taxonomies_id_id_nodes',
    },
  })
  .post('/metadata_taxonomies/:namespace/:taxonomy_key/nodes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.post_metadata_taxonomies_id_id_nodesParams,
    body: MetadataTaxonomiesModel.post_metadata_taxonomies_id_id_nodesBody,
    response: {
      201: 'MetadataTaxonomyNode',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Create metadata taxonomy node',
      description: 'Creates a new metadata taxonomy node.',
      operationId: 'post_metadata_taxonomies_id_id_nodes',
    },
  })
  .get('/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.get_metadata_taxonomies_id_id_nodes_idParams,
    response: {
      200: 'MetadataTaxonomyNode',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Get metadata taxonomy node by ID',
      description: 'Retrieves a metadata taxonomy node by its identifier.',
      operationId: 'get_metadata_taxonomies_id_id_nodes_id',
    },
  })
  .delete('/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.delete_metadata_taxonomies_id_id_nodes_idParams,
    response: {
      204: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Remove metadata taxonomy node',
      description:
        'Delete a metadata taxonomy node.\nThis deletion is permanent and cannot be reverted.\nOnly metadata taxonomy nodes without any children can be deleted.',
      operationId: 'delete_metadata_taxonomies_id_id_nodes_id',
    },
  })
  .patch('/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetadataTaxonomiesModel.patch_metadata_taxonomies_id_id_nodes_idParams,
    body: MetadataTaxonomiesModel.patch_metadata_taxonomies_id_id_nodes_idBody,
    response: {
      200: 'MetadataTaxonomyNode',
      400: 'ClientError',
      403: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Metadata taxonomies'],
      summary: 'Update metadata taxonomy node',
      description: 'Updates an existing metadata taxonomy node.',
      operationId: 'patch_metadata_taxonomies_id_id_nodes_id',
    },
  })
