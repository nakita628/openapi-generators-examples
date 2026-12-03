import { Hono } from 'hono'
import {
  postV1beta1CatalogSearchHandler,
  getV1beta1EntriesLookupHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  postV1beta1NameRenameHandler,
  getV1beta1ParentEntriesHandler,
  postV1beta1ParentEntriesHandler,
  getV1beta1ParentEntryGroupsHandler,
  postV1beta1ParentEntryGroupsHandler,
  postV1beta1ParentFieldsHandler,
  getV1beta1ParentPolicyTagsHandler,
  postV1beta1ParentPolicyTagsHandler,
  postV1beta1ParentTagTemplatesHandler,
  getV1beta1ParentTagsHandler,
  postV1beta1ParentTagsHandler,
  getV1beta1ParentTaxonomiesHandler,
  postV1beta1ParentTaxonomiesHandler,
  getV1beta1ParentTaxonomiesExportHandler,
  postV1beta1ParentTaxonomiesImportHandler,
  postV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/catalog:search',
    postV1beta1CatalogSearchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/entries:lookup',
    getV1beta1EntriesLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:rename',
    postV1beta1NameRenameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/entries',
    getV1beta1ParentEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/entries',
    postV1beta1ParentEntriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/entryGroups',
    getV1beta1ParentEntryGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/entryGroups',
    postV1beta1ParentEntryGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/fields',
    postV1beta1ParentFieldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/policyTags',
    getV1beta1ParentPolicyTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/policyTags',
    postV1beta1ParentPolicyTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/tagTemplates',
    postV1beta1ParentTagTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/tags',
    getV1beta1ParentTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/tags',
    postV1beta1ParentTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/taxonomies',
    getV1beta1ParentTaxonomiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/taxonomies',
    postV1beta1ParentTaxonomiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/taxonomies:export',
    getV1beta1ParentTaxonomiesExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/taxonomies:import',
    postV1beta1ParentTaxonomiesImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:getIamPolicy',
    postV1beta1ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
