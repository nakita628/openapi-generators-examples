import { Hono } from 'hono'
import {
  getActionCreatePlacementGroupHandler,
  postActionCreatePlacementGroupHandler,
} from '../routes'

export const actionCreatePlacementGroupHandler = new Hono()
  .get(
    '/#Action=CreatePlacementGroup',
    getActionCreatePlacementGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreatePlacementGroup',
    postActionCreatePlacementGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
