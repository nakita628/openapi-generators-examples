import { t, type UnwrapSchema } from 'elysia'
import {
  CreateCallRequestAnswerUrlSchema,
  CreateCallRequestNccoSchema,
  UpdateCallRequestEarmuffSchema,
  UpdateCallRequestHangupSchema,
  UpdateCallRequestMuteSchema,
  UpdateCallRequestTransferAnswerUrlSchema,
  UpdateCallRequestTransferNccoSchema,
  UpdateCallRequestUnearmuffSchema,
  UpdateCallRequestUnmuteSchema,
} from '../../components/schemas'

export const RootModel = {
  getCallsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        [
          'started',
          'ringing',
          'answered',
          'machine',
          'completed',
          'busy',
          'cancelled',
          'failed',
          'rejected',
          'timeout',
          'unanswered',
        ],
        { example: 'started', default: undefined },
      ),
    ),
    date_start: t.Optional(t.Date({ example: '2016-11-14T07:45:14Z' })),
    date_end: t.Optional(t.Date({ example: '2016-11-14T07:45:14Z' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    record_index: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    conversation_uuid: t.Optional(
      t.String({
        format: 'uuid',
        example: 'CON-f972836a-550f-45fa-956c-12a2ab5b7d22',
        title: 'The UUID of the Conversation',
        description: 'The unique identifier for the conversation this call leg is part of.',
      }),
    ),
  }),
  createCallBody: t.Union([CreateCallRequestNccoSchema, CreateCallRequestAnswerUrlSchema]),
  getCallParams: t.Object({ uuid: t.String() }),
  updateCallParams: t.Object({ uuid: t.String() }),
  updateCallBody: t.Union([
    UpdateCallRequestTransferNccoSchema,
    UpdateCallRequestTransferAnswerUrlSchema,
    UpdateCallRequestHangupSchema,
    UpdateCallRequestMuteSchema,
    UpdateCallRequestUnmuteSchema,
    UpdateCallRequestEarmuffSchema,
    UpdateCallRequestUnearmuffSchema,
  ]),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
