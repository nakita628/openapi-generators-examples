import { Elysia } from 'elysia'
import { ErrorSchema, LabelValuesOutputBodySchema } from '../../components/schemas'
import { LabelModel } from './model'

export const label = new Elysia()
  .model({ Error: ErrorSchema, LabelValuesOutputBody: LabelValuesOutputBodySchema })
  .get('/label/:name/values', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelModel.labelValuesParams,
    query: LabelModel.labelValuesQuery,
    response: { 200: 'LabelValuesOutputBody', default: 'Error' },
    detail: { tags: ['labels'], summary: 'Get label values', operationId: 'label-values' },
  })
