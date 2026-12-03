import { Hono } from 'hono'
import { getContentAspectIdHandler, getContentAspectIdCivixDocumentIdHandler } from '../routes'

export const contentHandler = new Hono()
  .get(
    '/content/:aspectId',
    getContentAspectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/content/:aspectId/:civixDocumentId',
    getContentAspectIdCivixDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
