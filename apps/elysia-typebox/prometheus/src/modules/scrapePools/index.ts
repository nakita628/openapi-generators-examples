import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ScrapePoolConfigDataSchema,
  ScrapePoolConfigOutputBodySchema,
  ScrapePoolsDiscoverySchema,
  ScrapePoolsOutputBodySchema,
} from '../../components/schemas'
import { ScrapePoolsModel } from './model'

export const scrapePools = new Elysia()
  .model({
    Error: ErrorSchema,
    ScrapePoolConfigData: ScrapePoolConfigDataSchema,
    ScrapePoolConfigOutputBody: ScrapePoolConfigOutputBodySchema,
    ScrapePoolsDiscovery: ScrapePoolsDiscoverySchema,
    ScrapePoolsOutputBody: ScrapePoolsOutputBodySchema,
  })
  .get('/scrape_pools', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ScrapePoolsOutputBody', default: 'Error' },
    detail: { tags: ['targets'], summary: 'Get scrape pools', operationId: 'get-scrape-pools' },
  })
  .get('/scrape_pools/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScrapePoolsModel.getScrapePoolConfigQuery,
    response: { 200: 'ScrapePoolConfigOutputBody', default: 'Error' },
    detail: {
      tags: ['targets'],
      summary: 'Get scrape pool configuration',
      operationId: 'get-scrape-pool-config',
    },
  })
