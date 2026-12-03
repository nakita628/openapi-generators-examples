import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema } from '../../components/schemas'

export const MarkAllAsReadModel = {
  markAllAsReadResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        complete: t.Boolean({
          description:
            'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
        }),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', complete: true } },
    ),
  ]),
} as const

export type MarkAllAsReadModel = {
  [k in keyof typeof MarkAllAsReadModel]: UnwrapSchema<(typeof MarkAllAsReadModel)[k]>
}
