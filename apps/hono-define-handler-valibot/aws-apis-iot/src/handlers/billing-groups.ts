import { Hono } from 'hono'
import {
  putBillingGroupsAddThingToBillingGroupHandler,
  getBillingGroupsBillingGroupNameHandler,
  postBillingGroupsBillingGroupNameHandler,
  deleteBillingGroupsBillingGroupNameHandler,
  patchBillingGroupsBillingGroupNameHandler,
  getBillingGroupsHandler,
  getBillingGroupsBillingGroupNameThingsHandler,
  putBillingGroupsRemoveThingFromBillingGroupHandler,
} from '../routes'

export const billingGroupsHandler = new Hono()
  .put(
    '/billing-groups/addThingToBillingGroup',
    putBillingGroupsAddThingToBillingGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-groups/:billingGroupName',
    getBillingGroupsBillingGroupNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing-groups/:billingGroupName',
    postBillingGroupsBillingGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/billing-groups/:billingGroupName',
    deleteBillingGroupsBillingGroupNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/billing-groups/:billingGroupName',
    patchBillingGroupsBillingGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-groups',
    getBillingGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing-groups/:billingGroupName/things',
    getBillingGroupsBillingGroupNameThingsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billing-groups/removeThingFromBillingGroup',
    putBillingGroupsRemoveThingFromBillingGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
