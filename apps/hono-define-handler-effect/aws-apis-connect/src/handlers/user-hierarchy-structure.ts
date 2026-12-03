import { Hono } from 'hono'
import {
  getUserHierarchyStructureInstanceIdHandler,
  postUserHierarchyStructureInstanceIdHandler,
} from '../routes'

export const userHierarchyStructureHandler = new Hono()
  .get(
    '/user-hierarchy-structure/:InstanceId',
    getUserHierarchyStructureInstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user-hierarchy-structure/:InstanceId',
    postUserHierarchyStructureInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
