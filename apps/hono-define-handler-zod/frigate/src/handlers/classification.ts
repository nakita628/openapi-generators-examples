import { Hono } from 'hono'
import {
  getClassificationNameDatasetHandler,
  getClassificationAttributesHandler,
  getClassificationNameTrainHandler,
  postClassificationNameTrainHandler,
  postClassificationNameDatasetCategoryDeleteHandler,
  postClassificationNameDatasetCategoryReclassifyHandler,
  putClassificationNameDatasetOldCategoryRenameHandler,
  postClassificationNameDatasetCategorizeHandler,
  postClassificationNameDatasetCategoryCreateHandler,
  postClassificationNameTrainDeleteHandler,
  postClassificationGenerateExamplesStateHandler,
  postClassificationGenerateExamplesObjectHandler,
  deleteClassificationNameHandler,
} from '../routes'

export const classificationHandler = new Hono()
  .get(
    '/classification/:name/dataset',
    getClassificationNameDatasetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classification/attributes',
    getClassificationAttributesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/classification/:name/train',
    getClassificationNameTrainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/:name/train',
    postClassificationNameTrainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/:name/dataset/:category/delete',
    postClassificationNameDatasetCategoryDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/:name/dataset/:category/reclassify',
    postClassificationNameDatasetCategoryReclassifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/classification/:name/dataset/:old_category/rename',
    putClassificationNameDatasetOldCategoryRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/:name/dataset/categorize',
    postClassificationNameDatasetCategorizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/:name/dataset/:category/create',
    postClassificationNameDatasetCategoryCreateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/:name/train/delete',
    postClassificationNameTrainDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/generate_examples/state',
    postClassificationGenerateExamplesStateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/classification/generate_examples/object',
    postClassificationGenerateExamplesObjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/classification/:name',
    deleteClassificationNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
