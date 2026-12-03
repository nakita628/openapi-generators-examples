import { Hono } from 'hono'
import {
  getResourcePositionsResourceIdentifierResourceTypeHandler,
  patchResourcePositionsResourceIdentifierResourceTypeHandler,
} from '../routes'

export const resourcePositionsHandler = new Hono()
  .get(
    '/resource-positions/:ResourceIdentifier#resourceType',
    getResourcePositionsResourceIdentifierResourceTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/resource-positions/:ResourceIdentifier#resourceType',
    patchResourcePositionsResourceIdentifierResourceTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
