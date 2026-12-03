import { Hono } from 'hono'
import {
  putThingGroupsAddThingToThingGroupHandler,
  getThingGroupsThingGroupNameHandler,
  postThingGroupsThingGroupNameHandler,
  deleteThingGroupsThingGroupNameHandler,
  patchThingGroupsThingGroupNameHandler,
  getThingGroupsHandler,
  getThingGroupsThingGroupNameThingsHandler,
  putThingGroupsRemoveThingFromThingGroupHandler,
  putThingGroupsUpdateThingGroupsForThingHandler,
} from '../routes'

export const thingGroupsHandler = new Hono()
  .put(
    '/thing-groups/addThingToThingGroup',
    putThingGroupsAddThingToThingGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/thing-groups/:thingGroupName',
    getThingGroupsThingGroupNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/thing-groups/:thingGroupName',
    postThingGroupsThingGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/thing-groups/:thingGroupName',
    deleteThingGroupsThingGroupNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/thing-groups/:thingGroupName',
    patchThingGroupsThingGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/thing-groups',
    getThingGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/thing-groups/:thingGroupName/things',
    getThingGroupsThingGroupNameThingsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/thing-groups/removeThingFromThingGroup',
    putThingGroupsRemoveThingFromThingGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/thing-groups/updateThingGroupsForThing',
    putThingGroupsUpdateThingGroupsForThingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
