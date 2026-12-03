import { Elysia } from 'elysia'
import { GetUsageResponseSuccessSchema } from '../../components/schemas'
import { UsageModel } from './model'

export const usage = new Elysia()
  .model({ GetUsageResponseSuccess: GetUsageResponseSuccessSchema })
  .get('/usage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetUsageResponseSuccess' },
    detail: {
      tags: ['Usage'],
      summary: 'Retrieve account usage',
      description: "Retrieve your account's current usage and plan limits.",
      operationId: 'usage/get',
    },
  })
