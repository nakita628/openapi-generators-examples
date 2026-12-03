import { Elysia, t } from 'elysia'
import { VariableMetadataSchema } from '../../components/schemas'
import { VarsModel } from './model'

export const vars = new Elysia()
  .model({ VariableMetadata: VariableMetadataSchema })
  .get('/vars', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VarsModel.GetVariablesListRequestQuery,
    headers: VarsModel.GetVariablesListRequestHeaders,
    response: {
      200: VarsModel.GetVariablesListRequestResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Variables'],
      operationId: 'GetVariablesListRequest',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
