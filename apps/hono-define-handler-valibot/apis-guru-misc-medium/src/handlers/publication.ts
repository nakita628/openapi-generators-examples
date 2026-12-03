import { Hono } from 'hono'
import {
  getPublicationIdForPublicationSlugHandler,
  getPublicationPublicationIdHandler,
  getPublicationPublicationIdArticlesHandler,
  getPublicationPublicationIdNewsletterHandler,
} from '../routes'

export const publicationHandler = new Hono()
  .get(
    '/publication/id_for/:publication_slug',
    getPublicationIdForPublicationSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/publication/:publication_id',
    getPublicationPublicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/publication/:publication_id/articles',
    getPublicationPublicationIdArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/publication/:publication_id/newsletter',
    getPublicationPublicationIdNewsletterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
