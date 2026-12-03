import { Elysia, t } from 'elysia'
import { CreativecommonsModel } from './model'

export const creativecommons = new Elysia().get('/creativecommons', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Videos\\Creative Commons'],
    summary: 'Get all Creative Commons licenses',
    description: 'This method returns all available Creative Commons licenses.',
    operationId: 'get_cc_licenses',
  },
})
