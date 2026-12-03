import { Elysia } from 'elysia'
import { VainfoModel } from './model'

export const vainfo = new Elysia().get('/vainfo', () => { throw new Error('Not implemented') }, {
  response: { 200: VainfoModel.vainfo_vainfo_getResponse200 },
  detail: {
    tags: ['App'],
    summary: 'Vainfo',
    description: '**Access:** Any authenticated user.',
    operationId: 'vainfo_vainfo_get',
    security: [{ frigateUserAuth: [] }],
  },
})
