import { Hono } from 'hono'
import {
  postTriggerEmbeddingHandler,
  putTriggerEmbeddingCameraNameNameHandler,
  deleteTriggerEmbeddingCameraNameNameHandler,
} from '../routes'

export const triggerHandler = new Hono()
  .post(
    '/trigger/embedding',
    postTriggerEmbeddingHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/trigger/embedding/:camera_name/:name',
    putTriggerEmbeddingCameraNameNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/trigger/embedding/:camera_name/:name',
    deleteTriggerEmbeddingCameraNameNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
