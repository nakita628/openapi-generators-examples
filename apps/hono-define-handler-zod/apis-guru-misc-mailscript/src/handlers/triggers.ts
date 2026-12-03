import { Hono } from 'hono'
import {
  getTriggersHandler,
  postTriggersHandler,
  putTriggersTriggerHandler,
  deleteTriggersTriggerHandler,
} from '../routes'

export const triggersHandler = new Hono()
  .get(
    '/triggers',
    getTriggersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/triggers',
    postTriggersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/triggers/:trigger',
    putTriggersTriggerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/triggers/:trigger',
    deleteTriggersTriggerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
