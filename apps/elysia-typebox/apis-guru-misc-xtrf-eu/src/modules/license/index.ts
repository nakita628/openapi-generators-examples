import { Elysia, t } from 'elysia'
import { LicenseModel } from './model'

export const license = new Elysia()
  .get('/license', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Returns license content.',
      description: 'Returns license content.',
      operationId: 'getLicense',
    },
  })
  .post('/license/refresh', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['License'],
      summary: 'Refreshes license content.',
      description:
        'Refreshes license content. This method returns OK immediately and license is refreshed asynchronously. It takes a while (usually a few seconds) for the license to be actually refreshed.',
      operationId: 'refresh',
    },
  })
