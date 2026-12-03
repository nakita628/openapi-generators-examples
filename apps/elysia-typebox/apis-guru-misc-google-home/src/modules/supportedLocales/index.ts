import { Elysia } from 'elysia'
import { Example15Schema } from '../../components/schemas'
import { SupportedLocalesModel } from './model'

export const supportedLocales = new Elysia()
  .model({ Example15: Example15Schema })
  .get('/supported_locales', () => { throw new Error('Not implemented') }, {
    response: { 200: SupportedLocalesModel.LocalesResponse200 },
    detail: {
      tags: ['Device Info'],
      summary: 'Locales',
      description: 'Simply returns a list of all supported locales.',
      operationId: 'Locales',
    },
  })
