import { Hono } from 'hono'
import {
  getCoursesHandler,
  getCoursesContentIdHandler,
  getCoursesContentIdActivationsHandler,
  putCoursesContentIdMetadataCategoryHandler,
  putCoursesContentIdMetadataLevelHandler,
  putCoursesContentIdMetadataTagsHandler,
  putCoursesContentIdMetadataTopicHandler,
  getCoursesContentIdPermissionsHandler,
  postCoursesRootContentIdPermissionsUserEmailHandler,
} from '../routes'

export const coursesHandler = new Hono()
  .get(
    '/courses',
    getCoursesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/courses/:contentId',
    getCoursesContentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/courses/:contentId/activations',
    getCoursesContentIdActivationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/courses/:contentId/metadata/category',
    putCoursesContentIdMetadataCategoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/courses/:contentId/metadata/level',
    putCoursesContentIdMetadataLevelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/courses/:contentId/metadata/tags',
    putCoursesContentIdMetadataTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/courses/:contentId/metadata/topic',
    putCoursesContentIdMetadataTopicHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/courses/:contentId/permissions',
    getCoursesContentIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/courses/:rootContentId/permissions/:userEmail',
    postCoursesRootContentIdPermissionsUserEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
