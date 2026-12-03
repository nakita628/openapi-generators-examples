import { Elysia, t } from 'elysia'
import {
  InvalidInputSchema,
  OperationIdSchema,
  ResendOperationAuthorizationRequestSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515ResendoperationauthorizationModel } from './model'

export const xAmzTargetRoute53domainsV20140515Resendoperationauthorization = new Elysia()
  .model({
    InvalidInput: InvalidInputSchema,
    OperationId: OperationIdSchema,
    ResendOperationAuthorizationRequest: ResendOperationAuthorizationRequestSchema,
  })
  .post(
    '/#X-Amz-Target=Route53Domains_v20140515.ResendOperationAuthorization',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53domainsV20140515ResendoperationauthorizationModel.ResendOperationAuthorizationHeaders,
      body: 'ResendOperationAuthorizationRequest',
      response: { 200: t.Void(), 480: 'InvalidInput' },
      detail: {
        tags: [],
        description: ' Resend the form of authorization email for this operation. ',
        operationId: 'ResendOperationAuthorization',
      },
    },
  )
