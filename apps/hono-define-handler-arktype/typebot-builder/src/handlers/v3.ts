import { Hono } from 'hono'
import { postV3GenerateUploadUrlHandler } from '../routes'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  postV3GenerateUploadUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
