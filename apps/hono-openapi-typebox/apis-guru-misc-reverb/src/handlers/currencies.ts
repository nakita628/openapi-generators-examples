import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const currenciesHandler = new Hono()
  .get(
    '/currencies/display',
    describeRoute({
      description: 'List of supported display currencies for browsing listings',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'List of supported display currencies for browsing listings',
      tags: ['currencies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/currencies/listing',
    describeRoute({
      description: 'List of supported listing currencies for shops',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'List of supported listing currencies for shops',
      tags: ['currencies'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
