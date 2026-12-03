import { Hono } from 'hono'
import {
  postProjectIdClassifyIterationsPublishedNameImageHandler,
  postProjectIdClassifyIterationsPublishedNameImageNostoreHandler,
  postProjectIdClassifyIterationsPublishedNameUrlHandler,
  postProjectIdClassifyIterationsPublishedNameUrlNostoreHandler,
  postProjectIdDetectIterationsPublishedNameImageHandler,
  postProjectIdDetectIterationsPublishedNameImageNostoreHandler,
  postProjectIdDetectIterationsPublishedNameUrlHandler,
  postProjectIdDetectIterationsPublishedNameUrlNostoreHandler,
} from '../routes'

export const projectIdHandler = new Hono()
  .post(
    '/:projectId/classify/iterations/:publishedName/image',
    postProjectIdClassifyIterationsPublishedNameImageHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/image/nostore',
    postProjectIdClassifyIterationsPublishedNameImageNostoreHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url',
    postProjectIdClassifyIterationsPublishedNameUrlHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectId/classify/iterations/:publishedName/url/nostore',
    postProjectIdClassifyIterationsPublishedNameUrlNostoreHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image',
    postProjectIdDetectIterationsPublishedNameImageHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/image/nostore',
    postProjectIdDetectIterationsPublishedNameImageNostoreHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url',
    postProjectIdDetectIterationsPublishedNameUrlHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:projectId/detect/iterations/:publishedName/url/nostore',
    postProjectIdDetectIterationsPublishedNameUrlNostoreHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
