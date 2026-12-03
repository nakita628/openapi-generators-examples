import { Elysia, t } from 'elysia'
import { ExamplesModel } from './model'

export const examples = new Elysia().get('/examples', () => { throw new Error('Not implemented') }, {
  response: { 201: t.Void(), 202: t.Void(), 400: t.Void(), default: t.Void() },
  detail: {
    tags: [],
    description: 'Showcase of responses with an `examples` property present.',
    operationId: 'getExamples',
  },
})
