import { Hono } from 'hono'
import {
  getTemplatesTemplateTypeHandler,
  getTemplatesTemplateTypeSlugHandler,
  putTemplatesTemplateTypeSlugHandler,
  postTemplatesTemplateTypeSlugRevertHandler,
  postTemplatesTemplateTypeSlugPreviewHandler,
  postTemplatesTemplateTypeSlugToggleDeliveryHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates/:template_type',
    getTemplatesTemplateTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:template_type/:slug',
    getTemplatesTemplateTypeSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/templates/:template_type/:slug',
    putTemplatesTemplateTypeSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_type/:slug/revert',
    postTemplatesTemplateTypeSlugRevertHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_type/:slug/preview',
    postTemplatesTemplateTypeSlugPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_type/:slug/toggle_delivery',
    postTemplatesTemplateTypeSlugToggleDeliveryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
