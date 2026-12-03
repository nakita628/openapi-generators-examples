import { t, type UnwrapSchema } from 'elysia'
import { ChangeRequestSchema } from '../../components/schemas'

export const ChangerequestsModel = {
  changeRequestDetailsParams: t.Object({
    changeRequestId: t.Integer({
      maximum: 9007199254740991,
      example: 37,
      description: 'Change request id',
    }),
  }),
  changeRequestDetailsResponse200: t.Object({
    action: t.Literal('changeRequestDetails', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(ChangeRequestSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateChangeRequestParams: t.Object({
    changeRequestId: t.Integer({
      maximum: 9007199254740991,
      example: 37,
      description: 'Change request id',
    }),
  }),
  updateChangeRequestBody: t.Object({
    description: t.Optional(t.String({ description: 'Change request description' })),
    name: t.Optional(t.String({ description: 'Change request name' })),
  }),
  updateChangeRequestResponse200: t.Object({
    action: t.Literal('updateChangeRequest', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(ChangeRequestSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  declineChangeRequestParams: t.Object({
    changeRequestId: t.Integer({
      maximum: 9007199254740991,
      example: 37,
      description: 'Change request id',
    }),
  }),
  declineChangeRequestResponse200: t.Object({
    action: t.Literal('declineChangeRequest', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(ChangeRequestSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  acceptChangeRequestParams: t.Object({
    changeRequestId: t.Integer({
      maximum: 9007199254740991,
      example: 37,
      description: 'Change request id',
    }),
  }),
  acceptChangeRequestBody: t.Object({
    status: t.Optional(
      t.UnionEnum(['pending deployment', 'deployed'], {
        example: 'deployed',
        description: 'New status of the change request',
        default: undefined,
      }),
    ),
  }),
  acceptChangeRequestResponse200: t.Object({
    action: t.Literal('acceptChangeRequest', { description: 'The id of the action' }),
    data: t.Object({ rules: t.Array(ChangeRequestSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type ChangerequestsModel = {
  [k in keyof typeof ChangerequestsModel]: UnwrapSchema<(typeof ChangerequestsModel)[k]>
}
