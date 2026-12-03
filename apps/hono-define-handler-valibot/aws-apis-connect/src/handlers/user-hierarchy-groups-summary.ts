import { Hono } from 'hono'
import { getUserHierarchyGroupsSummaryInstanceIdHandler } from '../routes'

export const userHierarchyGroupsSummaryHandler = new Hono().get(
  '/user-hierarchy-groups-summary/:InstanceId',
  getUserHierarchyGroupsSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
