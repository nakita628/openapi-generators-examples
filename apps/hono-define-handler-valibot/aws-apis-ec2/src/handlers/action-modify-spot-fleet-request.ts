import { Hono } from 'hono'
import {
  getActionModifySpotFleetRequestHandler,
  postActionModifySpotFleetRequestHandler,
} from '../routes'

export const actionModifySpotFleetRequestHandler = new Hono()
  .get(
    '/#Action=ModifySpotFleetRequest',
    getActionModifySpotFleetRequestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifySpotFleetRequest',
    postActionModifySpotFleetRequestHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
