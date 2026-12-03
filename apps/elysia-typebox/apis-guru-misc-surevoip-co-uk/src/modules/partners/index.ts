import { Elysia, t } from 'elysia'
import { PartnersModel } from './model'

export const partners = new Elysia().get('/partners', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['partners'],
    summary: 'List SureVoIP Partner accounts',
    operationId: 'getPartners',
  },
})
