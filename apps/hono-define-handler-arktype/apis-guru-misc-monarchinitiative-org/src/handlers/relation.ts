import { Hono } from 'hono'
import {
  getRelationUsageIndexHandler,
  getRelationUsageBetweenSubjectCategoryObjectCategoryHandler,
  getRelationUsagePivotHandler,
  getRelationUsagePivotLabelHandler,
} from '../routes'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    getRelationUsageIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    getRelationUsageBetweenSubjectCategoryObjectCategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/relation/usage/pivot',
    getRelationUsagePivotHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/relation/usage/pivot/label',
    getRelationUsagePivotLabelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
