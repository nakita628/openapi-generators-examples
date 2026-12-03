import { Hono } from 'hono'
import { getGlossaryPageNameMediaTypeExtensionHandler } from '../routes'

export const glossaryHandler = new Hono().get(
  '/glossary/:pageName:mediaTypeExtension',
  getGlossaryPageNameMediaTypeExtensionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
