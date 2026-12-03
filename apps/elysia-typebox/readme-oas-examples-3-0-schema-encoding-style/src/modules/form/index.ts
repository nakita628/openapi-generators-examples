import { Elysia, t } from 'elysia'
import { FormModel } from './model'

export const form = new Elysia().put('/form/primitive', ({ body }) => { throw new Error('Not implemented') }, {
  body: FormModel.encoding_formBody,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Form style serialization',
    description: 'Form style serialization',
    operationId: 'encoding_form',
  },
})
