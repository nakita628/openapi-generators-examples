import { Hono } from 'hono'
import {
  getPositionsResourceIdentifierResourceTypeHandler,
  patchPositionsResourceIdentifierResourceTypeHandler,
} from '../routes'

export const positionsHandler = new Hono()
  .get(
    '/positions/:ResourceIdentifier#resourceType',
    getPositionsResourceIdentifierResourceTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/positions/:ResourceIdentifier#resourceType',
    patchPositionsResourceIdentifierResourceTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
