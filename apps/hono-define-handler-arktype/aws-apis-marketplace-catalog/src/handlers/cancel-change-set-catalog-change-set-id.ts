import { Hono } from 'hono'
import { patchCancelChangeSetCatalogChangeSetIdHandler } from '../routes'

export const cancelChangeSetCatalogChangeSetIdHandler = new Hono().patch(
  '/CancelChangeSet#catalog&changeSetId',
  patchCancelChangeSetCatalogChangeSetIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
