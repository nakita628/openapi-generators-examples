import { Hono } from 'hono'
import { getDescribeChangeSetCatalogChangeSetIdHandler } from '../routes'

export const describeChangeSetCatalogChangeSetIdHandler = new Hono().get(
  '/DescribeChangeSet#catalog&changeSetId',
  getDescribeChangeSetCatalogChangeSetIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
