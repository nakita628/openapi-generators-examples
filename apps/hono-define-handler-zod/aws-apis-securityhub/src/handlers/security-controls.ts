import { Hono } from 'hono'
import {
  postSecurityControlsBatchGetHandler,
  getSecurityControlsDefinitionsHandler,
} from '../routes'

export const securityControlsHandler = new Hono()
  .post(
    '/securityControls/batchGet',
    postSecurityControlsBatchGetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/securityControls/definitions',
    getSecurityControlsDefinitionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
