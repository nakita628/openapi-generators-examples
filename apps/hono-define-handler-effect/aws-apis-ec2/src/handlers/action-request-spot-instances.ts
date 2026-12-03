import { Hono } from 'hono'
import {
  getActionRequestSpotInstancesHandler,
  postActionRequestSpotInstancesHandler,
} from '../routes'

export const actionRequestSpotInstancesHandler = new Hono()
  .get(
    '/#Action=RequestSpotInstances',
    getActionRequestSpotInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RequestSpotInstances',
    postActionRequestSpotInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
