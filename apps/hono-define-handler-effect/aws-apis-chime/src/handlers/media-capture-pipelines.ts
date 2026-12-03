import { Hono } from 'hono'
import {
  getMediaCapturePipelinesHandler,
  postMediaCapturePipelinesHandler,
  getMediaCapturePipelinesMediaPipelineIdHandler,
  deleteMediaCapturePipelinesMediaPipelineIdHandler,
} from '../routes'

export const mediaCapturePipelinesHandler = new Hono()
  .get(
    '/media-capture-pipelines',
    getMediaCapturePipelinesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media-capture-pipelines',
    postMediaCapturePipelinesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media-capture-pipelines/:mediaPipelineId',
    getMediaCapturePipelinesMediaPipelineIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media-capture-pipelines/:mediaPipelineId',
    deleteMediaCapturePipelinesMediaPipelineIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
