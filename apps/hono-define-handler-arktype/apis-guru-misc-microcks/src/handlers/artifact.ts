import { Hono } from 'hono'
import { postArtifactUploadHandler } from '../routes'

export const artifactHandler = new Hono().post(
  '/artifact/upload',
  postArtifactUploadHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
)
