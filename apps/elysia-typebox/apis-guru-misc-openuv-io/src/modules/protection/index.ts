import { Elysia } from 'elysia'
import { ProtectionResultSchema } from '../../components/schemas'
import { ProtectionModel } from './model'

export const protection = new Elysia()
  .model({ ProtectionResult: ProtectionResultSchema })
  .get('/protection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProtectionModel.getProtectionQuery,
    headers: ProtectionModel.getProtectionHeaders,
    response: { 200: 'ProtectionResult' },
    detail: {
      tags: [],
      description:
        'Get daily protection time by location, UV Index from and UV Index to with 10 minutes accuracy. Optional altitide and ozone level could be provided.',
      operationId: 'getProtection',
    },
  })
