import { Hono } from 'hono'
import {
  getLtrHandler,
  putLtrHandler,
  deleteLtrHandler,
  getLtrCachestatsHandler,
  postLtrClearcacheHandler,
  getLtrFeatureHandler,
  getLtrFeatureIdHandler,
  putLtrFeatureIdHandler,
  postLtrFeatureIdHandler,
  deleteLtrFeatureIdHandler,
  getLtrFeaturesetHandler,
  getLtrFeaturesetIdHandler,
  putLtrFeaturesetIdHandler,
  postLtrFeaturesetIdHandler,
  deleteLtrFeaturesetIdHandler,
  postLtrFeaturesetNameAddfeaturesHandler,
  postLtrFeaturesetNameAddfeaturesQueryHandler,
  postLtrFeaturesetNameCreatemodelHandler,
  getLtrModelHandler,
  getLtrModelIdHandler,
  putLtrModelIdHandler,
  deleteLtrModelIdHandler,
  getLtrStoreHandler,
  putLtrStoreHandler,
  deleteLtrStoreHandler,
  postLtrStoreClearcacheHandler,
  getLtrStoreFeatureHandler,
  getLtrStoreFeatureIdHandler,
  putLtrStoreFeatureIdHandler,
  postLtrStoreFeatureIdHandler,
  deleteLtrStoreFeatureIdHandler,
  getLtrStoreFeaturesetHandler,
  getLtrStoreFeaturesetIdHandler,
  putLtrStoreFeaturesetIdHandler,
  postLtrStoreFeaturesetIdHandler,
  deleteLtrStoreFeaturesetIdHandler,
  postLtrStoreFeaturesetNameAddfeaturesHandler,
  postLtrStoreFeaturesetNameAddfeaturesQueryHandler,
  postLtrStoreFeaturesetNameCreatemodelHandler,
  getLtrStoreModelHandler,
  getLtrStoreModelIdHandler,
  putLtrStoreModelIdHandler,
  deleteLtrStoreModelIdHandler,
} from '../routes'

export const ltrHandler = new Hono()
  .get(
    '/_ltr',
    getLtrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr',
    putLtrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr',
    deleteLtrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/_cachestats',
    getLtrCachestatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/_clearcache',
    postLtrClearcacheHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/_feature',
    getLtrFeatureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/_feature/:id',
    getLtrFeatureIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr/_feature/:id',
    putLtrFeatureIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/_feature/:id',
    postLtrFeatureIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr/_feature/:id',
    deleteLtrFeatureIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/_featureset',
    getLtrFeaturesetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/_featureset/:id',
    getLtrFeaturesetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr/_featureset/:id',
    putLtrFeaturesetIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/_featureset/:id',
    postLtrFeaturesetIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr/_featureset/:id',
    deleteLtrFeaturesetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/_featureset/:name/_addfeatures',
    postLtrFeaturesetNameAddfeaturesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/_featureset/:name/_addfeatures/:query',
    postLtrFeaturesetNameAddfeaturesQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/_featureset/:name/_createmodel',
    postLtrFeaturesetNameCreatemodelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/_model',
    getLtrModelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/_model/:id',
    getLtrModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr/_model/:id',
    putLtrModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr/_model/:id',
    deleteLtrModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/:store',
    getLtrStoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr/:store',
    putLtrStoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr/:store',
    deleteLtrStoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/:store/_clearcache',
    postLtrStoreClearcacheHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/:store/_feature',
    getLtrStoreFeatureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/:store/_feature/:id',
    getLtrStoreFeatureIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr/:store/_feature/:id',
    putLtrStoreFeatureIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/:store/_feature/:id',
    postLtrStoreFeatureIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr/:store/_feature/:id',
    deleteLtrStoreFeatureIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/:store/_featureset',
    getLtrStoreFeaturesetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/:store/_featureset/:id',
    getLtrStoreFeaturesetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr/:store/_featureset/:id',
    putLtrStoreFeaturesetIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/:store/_featureset/:id',
    postLtrStoreFeaturesetIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr/:store/_featureset/:id',
    deleteLtrStoreFeaturesetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/:store/_featureset/:name/_addfeatures',
    postLtrStoreFeaturesetNameAddfeaturesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/:store/_featureset/:name/_addfeatures/:query',
    postLtrStoreFeaturesetNameAddfeaturesQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ltr/:store/_featureset/:name/_createmodel',
    postLtrStoreFeaturesetNameCreatemodelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/:store/_model',
    getLtrStoreModelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ltr/:store/_model/:id',
    getLtrStoreModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ltr/:store/_model/:id',
    putLtrStoreModelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ltr/:store/_model/:id',
    deleteLtrStoreModelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
