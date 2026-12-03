import { Hono } from 'hono'
import { getTagGroupsIdJsonHandler, putTagGroupsIdJsonHandler } from '../routes'

export const tagGroupsHandler = new Hono()
  .get(
    '/tag_groups/:id.json',
    getTagGroupsIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tag_groups/:id.json',
    putTagGroupsIdJsonHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
