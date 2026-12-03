import { Hono } from 'hono'
import {
  getApiArticlesMediaTypeExtensionHandler,
  getApiBlogMediaTypeExtensionHandler,
  getApiGlossaryMediaTypeExtensionHandler,
  getApiQuestionsMediaTypeExtensionHandler,
  getApiStatesMediaTypeExtensionHandler,
  getApiTopicsMediaTypeExtensionHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/articles:mediaTypeExtension',
    getApiArticlesMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/blog:mediaTypeExtension',
    getApiBlogMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    getApiGlossaryMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/questions:mediaTypeExtension',
    getApiQuestionsMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/states:mediaTypeExtension',
    getApiStatesMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/topics:mediaTypeExtension',
    getApiTopicsMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
