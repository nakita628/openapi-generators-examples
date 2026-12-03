import { Hono } from 'hono'
import {
  getResourceProfilesResourceArnHandler,
  patchResourceProfilesResourceArnHandler,
} from '../routes'

export const resourceProfilesResourceArnHandler = new Hono()
  .get(
    '/resource-profiles#resourceArn',
    getResourceProfilesResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/resource-profiles#resourceArn',
    patchResourceProfilesResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
