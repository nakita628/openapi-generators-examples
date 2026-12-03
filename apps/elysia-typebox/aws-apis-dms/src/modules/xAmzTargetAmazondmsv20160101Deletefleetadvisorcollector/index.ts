import { Elysia, t } from 'elysia'
import {
  CollectorNotFoundFaultSchema,
  DeleteCollectorRequestSchema,
  InvalidResourceStateFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeletefleetadvisorcollectorModel } from './model'

export const xAmzTargetAmazondmsv20160101Deletefleetadvisorcollector = new Elysia()
  .model({
    CollectorNotFoundFault: CollectorNotFoundFaultSchema,
    DeleteCollectorRequest: DeleteCollectorRequestSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101DeletefleetadvisorcollectorModel.DeleteFleetAdvisorCollectorHeaders,
      body: 'DeleteCollectorRequest',
      response: { 200: t.Void(), 480: 'InvalidResourceStateFault', 481: 'CollectorNotFoundFault' },
      detail: {
        tags: [],
        description: 'Deletes the specified Fleet Advisor collector.',
        operationId: 'DeleteFleetAdvisorCollector',
      },
    },
  )
