import { Elysia, t } from 'elysia'
import { MultipleTypesMultipleExamplesModel } from './model'

export const multipleTypesMultipleExamples = new Elysia().post(
  '/multiple-types-multiple-examples',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: MultipleTypesMultipleExamplesModel.postMultipleTypesMultipleExamplesBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      summary: 'Multiple response types with multiple examples',
      operationId: 'postMultipleTypesMultipleExamples',
    },
  },
)
