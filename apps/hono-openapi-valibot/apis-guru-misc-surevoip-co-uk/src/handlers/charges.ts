import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const chargesHandler = new Hono()
  .get(
    '/charges',
    describeRoute({
      responses: { '200': { description: 'OK' } },
      summary: 'List charges',
      tags: ['charges'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/charges',
    describeRoute({
      responses: { '201': { description: 'Created,' } },
      summary: 'Create charges for invoices',
      tags: ['charges'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
