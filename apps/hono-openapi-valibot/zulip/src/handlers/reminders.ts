import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        reminders: v.pipe(
                          v.array(ReminderSchema),
                          v.description(
                            "Returns all of the current user's undelivered reminders,\nordered by `scheduled_delivery_timestamp` (ascending).\n",
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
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
                      ],
                    }),
                  ),
                ]),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        reminder_id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Unique ID of the scheduled message reminder.\n'),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ msg: '', reminder_id: 42, result: 'success' }] }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.partial(
        v.object({
          message_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The ID of the previously sent message to reference in the reminder message.\n',
            ),
            v.metadata({ examples: [1] }),
          ),
          scheduled_delivery_timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'The UNIX timestamp for when the reminder will be sent,\nin UTC seconds.\n',
            ),
            v.metadata({ examples: [5681662420] }),
          ),
          note: v.pipe(
            v.string(),
            v.description(
              'A note associated with the reminder shown in the Notification Bot message.\n\n**Changes**: New in Zulip 11.0 (feature level 415).\n',
            ),
            v.metadata({ examples: ['This is a reminder note.'] }),
          ),
        }),
      ),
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
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when no reminder exists\nwith the provided ID:\n',
                    ),
                    v.metadata({
                      examples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Reminder does not exist' },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        reminder_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
