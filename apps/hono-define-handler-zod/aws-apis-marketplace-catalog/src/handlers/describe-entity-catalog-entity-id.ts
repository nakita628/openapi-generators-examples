import { Hono } from 'hono'
import { getDescribeEntityCatalogEntityIdHandler } from '../routes'

export const describeEntityCatalogEntityIdHandler = new Hono().get(
  '/DescribeEntity#catalog&entityId',
  getDescribeEntityCatalogEntityIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
