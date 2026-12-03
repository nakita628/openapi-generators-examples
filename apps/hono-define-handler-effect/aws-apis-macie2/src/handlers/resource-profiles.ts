import { Hono } from 'hono'
import {
  getResourceProfilesArtifactsResourceArnHandler,
  getResourceProfilesDetectionsResourceArnHandler,
  patchResourceProfilesDetectionsResourceArnHandler,
} from '../routes'

export const resourceProfilesHandler = new Hono()
  .get(
    '/resource-profiles/artifacts#resourceArn',
    getResourceProfilesArtifactsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resource-profiles/detections#resourceArn',
    getResourceProfilesDetectionsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/resource-profiles/detections#resourceArn',
    patchResourceProfilesDetectionsResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
