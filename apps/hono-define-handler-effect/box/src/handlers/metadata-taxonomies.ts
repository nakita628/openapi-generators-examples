import { Hono } from 'hono'
import {
  postMetadataTaxonomiesHandler,
  getMetadataTaxonomiesNamespaceHandler,
  getMetadataTaxonomiesNamespaceTaxonomyKeyHandler,
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyHandler,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsHandler,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimHandler,
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesHandler,
  postMetadataTaxonomiesNamespaceTaxonomyKeyNodesHandler,
  getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler,
  deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler,
  patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler,
} from '../routes'

export const metadataTaxonomiesHandler = new Hono()
  .post(
    '/metadata_taxonomies',
    postMetadataTaxonomiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_taxonomies/:namespace',
    getMetadataTaxonomiesNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    getMetadataTaxonomiesNamespaceTaxonomyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    deleteMetadataTaxonomiesNamespaceTaxonomyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    patchMetadataTaxonomiesNamespaceTaxonomyKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels',
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    patchMetadataTaxonomiesNamespaceTaxonomyKeyLevelsLevelIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append',
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsAppendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim',
    postMetadataTaxonomiesNamespaceTaxonomyKeyLevelsTrimHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    getMetadataTaxonomiesNamespaceTaxonomyKeyNodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    postMetadataTaxonomiesNamespaceTaxonomyKeyNodesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    getMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    deleteMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    patchMetadataTaxonomiesNamespaceTaxonomyKeyNodesNodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
