import { Hono } from 'hono'
import {
  getVCmsApiBuilderIdIndexHandler,
  getVCmsApiBuilderIdContentTypeHandler,
  getVCmsApiBuilderIdContentTypeDocumentIdIndexHandler,
} from '../routes'

export const vHandler = new Hono()
  .get(
    '/_v/cms/api/:builderId/',
    getVCmsApiBuilderIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_v/cms/api/:builderId/:content-type',
    getVCmsApiBuilderIdContentTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_v/cms/api/:builderId/:content-type/:document-id/',
    getVCmsApiBuilderIdContentTypeDocumentIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
