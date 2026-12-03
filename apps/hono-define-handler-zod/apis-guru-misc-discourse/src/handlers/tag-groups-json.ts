import { Hono } from 'hono'
import { getTagGroupsJsonHandler, postTagGroupsJsonHandler } from '../routes'

export const tagGroupsJsonHandler = new Hono()
  .get(
    '/tag_groups.json',
    getTagGroupsJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tag_groups.json',
    postTagGroupsJsonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
