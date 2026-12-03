import { Elysia } from 'elysia'
import { DeprecateModel } from './model'

export const deprecate = new Elysia().post(
  '/:Version/:Flow-ID/deprecate',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: DeprecateModel.deprecateFlowParams,
    headers: DeprecateModel.deprecateFlowHeaders,
    response: { 200: DeprecateModel.deprecateFlowResponse200 },
    detail: {
      tags: ['Flows', 'Update Flow'],
      summary: 'Deprecate Flow',
      description:
        'Updates the status of the flow as "DEPRECATED". This action is not reversible. Only a published flow can be deprecated to prevent sending or opening it.',
      operationId: 'deprecateFlow',
      security: [{ bearerAuth: [] }],
    },
  },
)
