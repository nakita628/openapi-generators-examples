import { Hono } from 'hono'
import {
  getActionCancelReservedInstancesListingHandler,
  postActionCancelReservedInstancesListingHandler,
} from '../routes'

export const actionCancelReservedInstancesListingHandler = new Hono()
  .get(
    '/#Action=CancelReservedInstancesListing',
    getActionCancelReservedInstancesListingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelReservedInstancesListing',
    postActionCancelReservedInstancesListingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
