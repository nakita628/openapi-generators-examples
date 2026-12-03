import { Elysia, t } from 'elysia'
import { MultipleTypesSingleExampleModel } from './model'

export const multipleTypesSingleExample = new Elysia().post(
  '/multiple-types-single-example',
  ({ body }) => { throw new Error('Not implemented') },
  {
    body: MultipleTypesSingleExampleModel.postMultipleTypesSingleExampleBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      summary: 'Multiple response types with a single example',
      operationId: 'postMultipleTypesSingleExample',
    },
  },
)
