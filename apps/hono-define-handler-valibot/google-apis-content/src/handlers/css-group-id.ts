import { Hono } from 'hono'
import {
  getCssGroupIdCssesHandler,
  getCssGroupIdCssesCssDomainIdHandler,
  postCssGroupIdCssesCssDomainIdUpdatelabelsHandler,
} from '../routes'

export const cssGroupIdHandler = new Hono()
  .get(
    '/:cssGroupId/csses',
    getCssGroupIdCssesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:cssGroupId/csses/:cssDomainId',
    getCssGroupIdCssesCssDomainIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:cssGroupId/csses/:cssDomainId/updatelabels',
    postCssGroupIdCssesCssDomainIdUpdatelabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
