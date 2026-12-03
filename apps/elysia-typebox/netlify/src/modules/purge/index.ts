import { Elysia, t } from 'elysia'
import { PurgeSchema } from '../../components/schemas'
import { PurgeModel } from './model'

export const purge = new Elysia()
  .model({ Purge: PurgeSchema })
  .post('/purge', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Purge',
    response: { 202: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['purge'],
      summary: 'Purge cached content',
      description: "Purges cached content from Netlify's CDN. Supports purging by Cache-Tag.",
      operationId: 'purgeCache',
    },
  })
