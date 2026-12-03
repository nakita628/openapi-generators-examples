import { Hono } from 'hono'
import {
  postAnnotationsIndexHandler,
  getAnnotationsAccIdRgdIdHandler,
  getAnnotationsCountAccIdIncludeChildrenHandler,
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenHandler,
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeHandler,
  getAnnotationsReferenceRefRgdIdHandler,
  getAnnotationsRgdIdRgdIdHandler,
  getAnnotationsRgdIdRgdIdOntologyPrefixHandler,
  getAnnotationsAccIdRgdIdHandler2,
  getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenHandler,
} from '../routes'

export const annotationsHandler = new Hono()
  .post(
    '/annotations/',
    postAnnotationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/accId/:rgdId',
    getAnnotationsAccIdRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/count/:accId/:includeChildren',
    getAnnotationsCountAccIdIncludeChildrenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren',
    getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/count/:accId/:speciesTypeKey/:includeChildren/:objectType',
    getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectTypeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/annotations/reference/:refRgdId',
    getAnnotationsReferenceRefRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/rgdId/:rgdId',
    getAnnotationsRgdIdRgdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/rgdId/:rgdId/:ontologyPrefix',
    getAnnotationsRgdIdRgdIdOntologyPrefixHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/:accId/:rgdId',
    getAnnotationsAccIdRgdIdHandler2(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/annotations/:accId/:speciesTypeKey/:includeChildren',
    getAnnotationsAccIdSpeciesTypeKeyIncludeChildrenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
