import { Hono } from 'hono'
import {
  getEsBlogPageNameMediaTypeExtensionHandler,
  getEsGlossaryPageNameMediaTypeExtensionHandler,
  getEsQuestionPageNameMediaTypeExtensionHandler,
  getEsPageNameMediaTypeExtensionHandler,
  getEsStateNameMediaTypeExtensionHandler,
} from '../routes'

export const esHandler = new Hono()
  .get(
    '/es/blog/:pageName:mediaTypeExtension',
    getEsBlogPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    getEsGlossaryPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    getEsQuestionPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    getEsPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    getEsStateNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
