import { Hono } from 'hono'
import {
  getRenderTemplateHandler,
  postRenderTemplateHandler,
  getRenderTemplateIdHandler,
  postRenderTemplateIdHandler,
} from '../routes'

export const renderHandler = new Hono()
  .get(
    '/_render/template',
    getRenderTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_render/template',
    postRenderTemplateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_render/template/:id',
    getRenderTemplateIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_render/template/:id',
    postRenderTemplateIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
