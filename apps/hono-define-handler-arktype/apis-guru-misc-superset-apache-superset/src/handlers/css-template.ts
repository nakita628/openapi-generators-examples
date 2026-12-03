import { Hono } from 'hono'
import {
  getCssTemplateIndexHandler,
  postCssTemplateIndexHandler,
  deleteCssTemplateIndexHandler,
  getCssTemplateInfoHandler,
  getCssTemplateRelatedColumnNameHandler,
  getCssTemplatePkHandler,
  putCssTemplatePkHandler,
  deleteCssTemplatePkHandler,
} from '../routes'

export const cssTemplateHandler = new Hono()
  .get(
    '/css_template/',
    getCssTemplateIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/css_template/',
    postCssTemplateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/css_template/',
    deleteCssTemplateIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/css_template/_info',
    getCssTemplateInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/css_template/related/:column_name',
    getCssTemplateRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/css_template/:pk',
    getCssTemplatePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/css_template/:pk',
    putCssTemplatePkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/css_template/:pk',
    deleteCssTemplatePkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
