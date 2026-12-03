import { Hono } from 'hono'
import {
  getActionCreateReservedInstancesListingHandler,
  postActionCreateReservedInstancesListingHandler,
} from '../routes'

export const actionCreateReservedInstancesListingHandler = new Hono()
  .get(
    '/#Action=CreateReservedInstancesListing',
    getActionCreateReservedInstancesListingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateReservedInstancesListing',
    postActionCreateReservedInstancesListingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
