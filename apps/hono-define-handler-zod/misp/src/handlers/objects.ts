import { Hono } from 'hono'
import {
  postObjectsRestsearchHandler,
  postObjectsAddEventIdObjectTemplateIdHandler,
  getObjectsViewObjectIdHandler,
  deleteObjectsDeleteObjectIdHardDeleteHandler,
} from '../routes'

export const objectsHandler = new Hono()
  .post(
    '/objects/restsearch',
    postObjectsRestsearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/objects/add/:eventId/:objectTemplateId',
    postObjectsAddEventIdObjectTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/objects/view/:objectId',
    getObjectsViewObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/objects/delete/:objectId/:hardDelete',
    deleteObjectsDeleteObjectIdHardDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
