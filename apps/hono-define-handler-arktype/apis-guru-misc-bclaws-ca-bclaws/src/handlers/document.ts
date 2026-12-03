import { Hono } from 'hono'
import {
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdHandler,
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringHandler,
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlHandler,
  getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringHandler,
} from '../routes'

export const documentHandler = new Hono()
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId',
    getDocumentIdAspectIdCivixIndexIdCivixDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/search/:searchString',
    getDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml',
    getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/document/id/:aspectId/:civixIndexId/:civixDocumentId/xml/search/:searchString',
    getDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
