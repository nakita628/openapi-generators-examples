import { t, type UnwrapSchema } from 'elysia'
import { SenderIdRequestSchema, SenderIDSchema } from '../../components/schemas'

export const SendersModel = {
  GETV3SendersHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETV3SendersResponse200: t.Object({ result: t.Optional(t.Array(SenderIDSchema)) }),
  POST_sendersHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POST_sendersBody: t.Intersect(
    [
      SenderIdRequestSchema,
      t.Object({ from: t.Optional(t.Object({})), reply_to: t.Optional(t.Object({})) }),
    ],
    {
      example: {
        address: '123 Elm St.',
        address_2: 'Apt. 456',
        city: 'Denver',
        country: 'United States',
        from: { email: 'from@example.com', name: 'Example INC' },
        nickname: 'My Sender ID',
        reply_to: { email: 'replyto@example.com', name: 'Example INC' },
        state: 'Colorado',
        zip: '80202',
      },
    },
  ),
  POST_sendersResponse400: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  GETV3SendersSenderIdParams: t.Object({ sender_id: t.Integer({ maximum: 9007199254740991 }) }),
  GETV3SendersSenderIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETV3SendersSenderIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  DELETEV3SendersSenderIdParams: t.Object({ sender_id: t.Integer({ maximum: 9007199254740991 }) }),
  DELETEV3SendersSenderIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEV3SendersSenderIdResponse204: t.Object({}),
  DELETEV3SendersSenderIdResponse403: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  DELETEV3SendersSenderIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  PATCHV3SendersSenderIdParams: t.Object({ sender_id: t.Integer({ maximum: 9007199254740991 }) }),
  PATCHV3SendersSenderIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHV3SendersSenderIdResponse400: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  PATCHV3SendersSenderIdResponse403: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  PATCHV3SendersSenderIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  POSTV3SendersSenderIdResendVerificationParams: t.Object({
    sender_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTV3SendersSenderIdResendVerificationHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTV3SendersSenderIdResendVerificationResponse204: t.Object({}),
  POSTV3SendersSenderIdResendVerificationResponse400: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  POSTV3SendersSenderIdResendVerificationResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
} as const

export type SendersModel = {
  [k in keyof typeof SendersModel]: UnwrapSchema<(typeof SendersModel)[k]>
}
