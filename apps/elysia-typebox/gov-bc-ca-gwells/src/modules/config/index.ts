import { Elysia, t } from 'elysia'
import { ConfigModel } from './model'

export const config = new Elysia().get('/config', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['config'],
    description: 'serves general configuration',
    operationId: 'config_list',
  },
})
