import { Elysia, t } from 'elysia'
import { SingleTypeMultipleExamplesModel } from './model'

export const singleTypeMultipleExamples = new Elysia().get(
  '/single-type-multiple-examples',
  () => { throw new Error('Not implemented') },
  {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      summary: 'Single media type with multiple examples',
      operationId: 'getSingleTypeMultipleExamples',
    },
  },
)
