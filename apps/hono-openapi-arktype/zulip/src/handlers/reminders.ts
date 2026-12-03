import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ReminderSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const remindersHandler = new Hono()
  .get(
    '/reminders',
    describeRoute({
      operationId: 'get-reminders',
      tags: ['reminders'],
      summary: 'Get reminders',
      description:
        'Fetch all [reminders](/help/schedule-a-reminder) for the\ncurrent user.\n\nReminders are messages the user has scheduled to be sent in the\nfuture to themself.\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'reminders?': type(ReminderSchema)
                      .array()
                      .describe(
                        "Returns all of the current user's undelivered reminders,\nordered by `scheduled_delivery_timestamp` (ascending).\n",
                      ),
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reminders',
    describeRoute({
      operationId: 'create-message-reminder',
      tags: ['reminders'],
      summary: 'Create a message reminder',
      description:
        'Schedule a reminder to be sent to the current user at the specified time. The reminder will link the relevant message.\n\n**Changes**: New in Zulip 11.0 (feature level 381).\n',
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                type(JsonSuccessBaseSchema).and(
                  type({
                    'result?': 'unknown',
                    'msg?': 'unknown',
                    'ignored_parameters_unsupported?': 'unknown',
                    'reminder_id?': type('number.integer').describe(
                      'Unique ID of the scheduled message reminder.\n',
                    ),
                    '+': 'reject',
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        'message_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'The ID of the previously sent message to reference in the reminder message.\n',
          ),
        'scheduled_delivery_timestamp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The UNIX timestamp for when the reminder will be sent,\nin UTC seconds.\n'),
        'note?': type('string').describe(
          'A note associated with the reminder shown in the Notification Bot message.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reminders/:reminder_id',
    describeRoute({
      operationId: 'delete-reminder',
      tags: ['reminders'],
      summary: 'Delete a reminder',
      description:
        'Delete, and therefore cancel sending, a previously [scheduled\nreminder](/help/schedule-a-reminder).\n\n**Changes**: New in Zulip 11.0 (feature level 399).\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'A typical failed JSON response for when no reminder exists\nwith the provided ID:\n',
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        reminder_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
