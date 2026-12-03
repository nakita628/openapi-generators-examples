import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema, JsonSuccessBaseSchema, ReminderSchema } from '../../components/schemas'

export const RemindersModel = {
  getRemindersResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        reminders: t.Optional(
          t.Array(ReminderSchema, {
            description:
              "Returns all of the current user's undelivered reminders,\nordered by `scheduled_delivery_timestamp` (ascending).\n",
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          reminders: [
            {
              reminder_id: 27,
              to: [6],
              type: 'private',
              content: 'Hi',
              rendered_content: '<p>Hi</p>',
              scheduled_delivery_timestamp: 1681662420,
              failed: false,
              reminder_target_message_id: 42,
            },
          ],
        },
      },
    ),
  ]),
  createMessageReminderBody: t.Object({
    message_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The ID of the previously sent message to reference in the reminder message.\n',
      }),
    ),
    scheduled_delivery_timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5681662420,
        description: 'The UNIX timestamp for when the reminder will be sent,\nin UTC seconds.\n',
      }),
    ),
    note: t.Optional(
      t.String({
        example: 'This is a reminder note.',
        description:
          'A note associated with the reminder shown in the Notification Bot message.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
      }),
    ),
  }),
  createMessageReminderResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        reminder_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Unique ID of the scheduled message reminder.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { msg: '', reminder_id: 42, result: 'success' } },
    ),
  ]),
  deleteReminderParams: t.Object({ reminder_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteReminderResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type RemindersModel = {
  [k in keyof typeof RemindersModel]: UnwrapSchema<(typeof RemindersModel)[k]>
}
