import { Hono } from 'hono'
import {
  getDesignerTemplatesIndexHandler,
  postDesignerTemplatesIndexHandler,
  postDesignerTemplatesPreviewHandler,
  getDesignerTemplatesIdHandler,
  putDesignerTemplatesIdHandler,
  deleteDesignerTemplatesIdHandler,
  postDesignerTemplatesIdGenerateHandler,
} from '../routes'

export const designerHandler = new Hono()
  .get(
    '/designer/templates/',
    getDesignerTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/designer/templates/',
    postDesignerTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/designer/templates/preview',
    postDesignerTemplatesPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/designer/templates/:id',
    getDesignerTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/designer/templates/:id',
    putDesignerTemplatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/designer/templates/:id',
    deleteDesignerTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/designer/templates/:id/generate',
    postDesignerTemplatesIdGenerateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
