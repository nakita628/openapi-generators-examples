import { Hono } from 'hono'
import {
  postDynamicThingGroupsThingGroupNameHandler,
  deleteDynamicThingGroupsThingGroupNameHandler,
  patchDynamicThingGroupsThingGroupNameHandler,
} from '../routes'

export const dynamicThingGroupsHandler = new Hono()
  .post(
    '/dynamic-thing-groups/:thingGroupName',
    postDynamicThingGroupsThingGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dynamic-thing-groups/:thingGroupName',
    deleteDynamicThingGroupsThingGroupNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/dynamic-thing-groups/:thingGroupName',
    patchDynamicThingGroupsThingGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
