import { Hono } from 'hono'
import { getHookEventsHandler, getHookEventsSubjectTypeHandler } from '../routes'

export const hookEventsHandler = new Hono()
  .get(
    '/hook_events',
    getHookEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hook_events/:subject_type',
    getHookEventsSubjectTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
