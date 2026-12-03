import { Hono } from 'hono'
import {
  getActionDeletePlacementGroupHandler,
  postActionDeletePlacementGroupHandler,
} from '../routes'

export const actionDeletePlacementGroupHandler = new Hono()
  .get(
    '/#Action=DeletePlacementGroup',
    getActionDeletePlacementGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeletePlacementGroup',
    postActionDeletePlacementGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
