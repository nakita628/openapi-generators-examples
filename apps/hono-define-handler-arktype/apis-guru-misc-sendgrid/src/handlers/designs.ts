import { Hono } from 'hono'
import {
  getDesignsHandler,
  postDesignsHandler,
  getDesignsPreBuiltsHandler,
  getDesignsPreBuiltsIdHandler,
  postDesignsPreBuiltsIdHandler,
  getDesignsIdHandler,
  postDesignsIdHandler,
  deleteDesignsIdHandler,
  patchDesignsIdHandler,
} from '../routes'

export const designsHandler = new Hono()
  .get(
    '/designs',
    getDesignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/designs',
    postDesignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/designs/pre-builts',
    getDesignsPreBuiltsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/designs/pre-builts/:id',
    getDesignsPreBuiltsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/designs/pre-builts/:id',
    postDesignsPreBuiltsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/designs/:id',
    getDesignsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/designs/:id',
    postDesignsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/designs/:id',
    deleteDesignsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/designs/:id',
    patchDesignsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
