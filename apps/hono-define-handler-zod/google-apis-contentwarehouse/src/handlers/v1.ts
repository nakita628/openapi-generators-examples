import { Hono } from 'hono'
import {
  postV1LocationInitializeHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameDeleteHandler,
  postV1NameGetHandler,
  postV1NameLockHandler,
  postV1ParentDocumentLinksHandler,
  getV1ParentDocumentSchemasHandler,
  postV1ParentDocumentSchemasHandler,
  postV1ParentDocumentsHandler,
  postV1ParentDocumentsSearchHandler,
  postV1ParentLinkedSourcesHandler,
  postV1ParentLinkedTargetsHandler,
  getV1ParentRuleSetsHandler,
  postV1ParentRuleSetsHandler,
  getV1ParentSynonymSetsHandler,
  postV1ParentSynonymSetsHandler,
  postV1ResourceFetchAclHandler,
  postV1ResourceSetAclHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:location:initialize',
    postV1LocationInitializeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:delete',
    postV1NameDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:get',
    postV1NameGetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:lock',
    postV1NameLockHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/documentLinks',
    postV1ParentDocumentLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/documentSchemas',
    getV1ParentDocumentSchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/documentSchemas',
    postV1ParentDocumentSchemasHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/documents',
    postV1ParentDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/documents:search',
    postV1ParentDocumentsSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/linkedSources',
    postV1ParentLinkedSourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/linkedTargets',
    postV1ParentLinkedTargetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/ruleSets',
    getV1ParentRuleSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/ruleSets',
    postV1ParentRuleSetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/synonymSets',
    getV1ParentSynonymSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/synonymSets',
    postV1ParentSynonymSetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:fetchAcl',
    postV1ResourceFetchAclHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setAcl',
    postV1ResourceSetAclHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
