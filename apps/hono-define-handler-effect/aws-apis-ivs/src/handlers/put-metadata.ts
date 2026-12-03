import { Hono } from 'hono'
import { postPutMetadataHandler } from '../routes'

export const putMetadataHandler = new Hono().post(
  '/PutMetadata',
  postPutMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
