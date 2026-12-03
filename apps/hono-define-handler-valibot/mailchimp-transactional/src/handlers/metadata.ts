import { Hono } from 'hono'
import {
  postMetadataListHandler,
  postMetadataAddHandler,
  postMetadataUpdateHandler,
  postMetadataDeleteHandler,
} from '../routes'

export const metadataHandler = new Hono()
  .post(
    '/metadata/list',
    postMetadataListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata/add',
    postMetadataAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata/update',
    postMetadataUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata/delete',
    postMetadataDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
