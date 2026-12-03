import { Elysia, t } from 'elysia'
import { DumpsModel } from './model'

export const dumps = new Elysia().post('/dumps', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Dumps'],
    summary: 'Create a dump',
    description: 'Create a dump',
    operationId: 'createADump',
  },
})
