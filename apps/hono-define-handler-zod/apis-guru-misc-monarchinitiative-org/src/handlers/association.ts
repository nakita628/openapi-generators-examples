import { Hono } from 'hono'
import {
  getAssociationBetweenSubjectObjectHandler,
  getAssociationFindSubjectCategoryHandler,
  getAssociationFindSubjectCategoryObjectCategoryHandler,
  getAssociationFromSubjectHandler,
  getAssociationToObjectHandler,
  getAssociationTypeAssociationTypeHandler,
  getAssociationIdHandler,
} from '../routes'

export const associationHandler = new Hono()
  .get(
    '/association/between/:subject/:object',
    getAssociationBetweenSubjectObjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/association/find/:subject_category',
    getAssociationFindSubjectCategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/association/find/:subject_category/:object_category',
    getAssociationFindSubjectCategoryObjectCategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/association/from/:subject',
    getAssociationFromSubjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/association/to/:object',
    getAssociationToObjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/association/type/:association_type',
    getAssociationTypeAssociationTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/association/:id',
    getAssociationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
