import { Elysia, t } from 'elysia'
import { SingleTypeSingleExampleModel } from './model'

export const singleTypeSingleExample = new Elysia().get('/single-type-single-example', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 400: t.Void() },
  detail: {
    tags: [],
    summary: 'Single media type with a single example',
    operationId: 'getSingleTypeSingleExample',
  },
})
