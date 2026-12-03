import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  UpdateHITTypeOfHITRequestSchema,
  UpdateHITTypeOfHITResponseSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117UpdatehittypeofhitModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Updatehittypeofhit = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    UpdateHITTypeOfHITRequest: UpdateHITTypeOfHITRequestSchema,
    UpdateHITTypeOfHITResponse: UpdateHITTypeOfHITResponseSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITTypeOfHIT',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117UpdatehittypeofhitModel.UpdateHITTypeOfHITHeaders,
      body: 'UpdateHITTypeOfHITRequest',
      response: { 200: 'UpdateHITTypeOfHITResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          ' The <code>UpdateHITTypeOfHIT</code> operation allows you to change the HITType properties of a HIT. This operation disassociates the HIT from its old HITType properties and associates it with the new HITType properties. The HIT takes on the properties of the new HITType in place of the old ones. ',
        operationId: 'UpdateHITTypeOfHIT',
      },
    },
  )
