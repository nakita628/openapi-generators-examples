import { Elysia, t } from 'elysia'
import { ExampleModel } from './model'

export const example = new Elysia().get('/example', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 204: t.Void() },
  detail: {
    tags: [],
    description: 'Showcase of responses with an `example` property present.',
    operationId: 'getExample',
  },
})
