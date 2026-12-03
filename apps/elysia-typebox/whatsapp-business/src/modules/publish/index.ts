import { Elysia } from 'elysia'
import { PublishModel } from './model'

export const publish = new Elysia().post(
  '/:Version/:Flow-ID/publish',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: PublishModel.publishFlowParams,
    headers: PublishModel.publishFlowHeaders,
    response: { 200: PublishModel.publishFlowResponse200 },
    detail: {
      tags: ['Flows', 'Update Flow'],
      summary: 'Publish Flow',
      description:
        'Updates the status of the flow as "PUBLISHED". This action is not reversible. The flow and its assets become immutable once published. To update the flow, you must create a new flow and specify the previous flow id as the \\`clone_flow_id\\` parameter',
      operationId: 'publishFlow',
      security: [{ bearerAuth: [] }],
    },
  },
)
