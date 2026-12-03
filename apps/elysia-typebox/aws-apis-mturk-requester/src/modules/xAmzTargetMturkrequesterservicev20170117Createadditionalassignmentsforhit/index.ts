import { Elysia } from 'elysia'
import {
  CreateAdditionalAssignmentsForHITRequestSchema,
  CreateAdditionalAssignmentsForHITResponseSchema,
  EntityIdSchema,
  IdempotencyTokenSchema,
  IntegerSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117CreateadditionalassignmentsforhitModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Createadditionalassignmentsforhit =
  new Elysia()
    .model({
      CreateAdditionalAssignmentsForHITRequest: CreateAdditionalAssignmentsForHITRequestSchema,
      CreateAdditionalAssignmentsForHITResponse: CreateAdditionalAssignmentsForHITResponseSchema,
      EntityId: EntityIdSchema,
      IdempotencyToken: IdempotencyTokenSchema,
      Integer: IntegerSchema,
      RequestError: RequestErrorSchema,
      ServiceFault: ServiceFaultSchema,
    })
    .post(
      '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateAdditionalAssignmentsForHIT',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetMturkrequesterservicev20170117CreateadditionalassignmentsforhitModel.CreateAdditionalAssignmentsForHITHeaders,
        body: 'CreateAdditionalAssignmentsForHITRequest',
        response: {
          200: 'CreateAdditionalAssignmentsForHITResponse',
          480: 'ServiceFault',
          481: 'RequestError',
        },
        detail: {
          tags: [],
          description:
            '<p> The <code>CreateAdditionalAssignmentsForHIT</code> operation increases the maximum number of assignments of an existing HIT. </p> <p> To extend the maximum number of assignments, specify the number of additional assignments.</p> <note> <ul> <li> <p>HITs created with fewer than 10 assignments cannot be extended to have 10 or more assignments. Attempting to add assignments in a way that brings the total number of assignments for a HIT from fewer than 10 assignments to 10 or more assignments will result in an <code>AWS.MechanicalTurk.InvalidMaximumAssignmentsIncrease</code> exception.</p> </li> <li> <p>HITs that were created before July 22, 2015 cannot be extended. Attempting to extend HITs that were created before July 22, 2015 will result in an <code>AWS.MechanicalTurk.HITTooOldForExtension</code> exception. </p> </li> </ul> </note>',
          operationId: 'CreateAdditionalAssignmentsForHIT',
        },
      },
    )
