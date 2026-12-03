import { Hono } from 'hono'
import {
  postAttributesRestSearchHandler,
  postAttributesAddEventIdHandler,
  putAttributesEditAttributeIdHandler,
  deleteAttributesDeleteAttributeIdHandler,
  postAttributesRestoreAttributeIdHandler,
  postAttributesAddTagAttributeIdTagIdLocalLocalHandler,
  postAttributesRemoveTagAttributeIdTagIdHandler,
  getAttributesHandler,
  getAttributesViewAttributeIdHandler,
  getAttributesGetAttributeByB64ValueBase64ValueHandler,
  getAttributesAttributeStatisticsContextPercentageHandler,
  getAttributesDescribeTypesHandler,
  postAttributesEnrichAttributeIdHandler,
} from '../routes'

export const attributesHandler = new Hono()
  .post(
    '/attributes/restSearch',
    postAttributesRestSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attributes/add/:eventId',
    postAttributesAddEventIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/attributes/edit/:attributeId',
    putAttributesEditAttributeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/attributes/delete/:attributeId',
    deleteAttributesDeleteAttributeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attributes/restore/:attributeId',
    postAttributesRestoreAttributeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attributes/addTag/:attributeId/:tagId/local::local',
    postAttributesAddTagAttributeIdTagIdLocalLocalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attributes/removeTag/:attributeId/:tagId',
    postAttributesRemoveTagAttributeIdTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attributes',
    getAttributesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attributes/view/:attributeId',
    getAttributesViewAttributeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attributes/getAttributeByB64Value/:base64Value',
    getAttributesGetAttributeByB64ValueBase64ValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attributes/attributeStatistics/:context/:percentage',
    getAttributesAttributeStatisticsContextPercentageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/attributes/describeTypes',
    getAttributesDescribeTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/attributes/enrich/:attributeId',
    postAttributesEnrichAttributeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
