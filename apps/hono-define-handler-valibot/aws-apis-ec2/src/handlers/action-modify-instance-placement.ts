import { Hono } from 'hono'
import {
  getActionModifyInstancePlacementHandler,
  postActionModifyInstancePlacementHandler,
} from '../routes'

export const actionModifyInstancePlacementHandler = new Hono()
  .get(
    '/#Action=ModifyInstancePlacement',
    getActionModifyInstancePlacementHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyInstancePlacement',
    postActionModifyInstancePlacementHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
