import { Elysia } from 'elysia'
import { NvinfoModel } from './model'

export const nvinfo = new Elysia().get('/nvinfo', () => { throw new Error('Not implemented') }, {
  response: { 200: NvinfoModel.nvinfo_nvinfo_getResponse200 },
  detail: {
    tags: ['App'],
    summary: 'Nvinfo',
    description: '**Access:** Any authenticated user.',
    operationId: 'nvinfo_nvinfo_get',
    security: [{ frigateUserAuth: [] }],
  },
})
