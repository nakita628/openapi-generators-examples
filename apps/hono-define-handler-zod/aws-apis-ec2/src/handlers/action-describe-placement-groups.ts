import { Hono } from 'hono'
import {
  getActionDescribePlacementGroupsHandler,
  postActionDescribePlacementGroupsHandler,
} from '../routes'

export const actionDescribePlacementGroupsHandler = new Hono()
  .get(
    '/#Action=DescribePlacementGroups',
    getActionDescribePlacementGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribePlacementGroups',
    postActionDescribePlacementGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
