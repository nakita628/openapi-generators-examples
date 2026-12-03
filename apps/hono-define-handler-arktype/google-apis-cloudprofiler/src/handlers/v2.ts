import { Hono } from 'hono'
import {
  patchV2NameHandler,
  postV2ParentProfilesHandler,
  postV2ParentProfilesCreateOfflineHandler,
} from '../routes'

export const v2Handler = new Hono()
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/profiles',
    postV2ParentProfilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/profiles:createOffline',
    postV2ParentProfilesCreateOfflineHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
