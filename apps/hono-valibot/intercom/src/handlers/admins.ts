import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntercomVersionSchema } from '../components'

export const adminsHandler = new Hono()
  .put(
    '/admins/:admin_id/away',
    sValidator(
      'param',
      v.object({
        admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        away_mode_enabled: v.pipe(
          v.boolean(),
          v.description(
            'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
          ),
          v.metadata({ examples: [true] }),
        ),
        away_mode_reassign: v.pipe(
          v.boolean(),
          v.description(
            'Set to "true" to assign any new conversation replies to your default inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
        away_status_reason_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/activity_logs',
    sValidator(
      'query',
      v.object({
        created_at_after: v.optional(v.string()),
        created_at_before: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/activity_logs/search',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        created_at_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
            ),
            v.metadata({ examples: [1677253093] }),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
            ),
            v.metadata({ examples: [1677861493] }),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
            ),
            v.metadata({ examples: [['app_name_change', 'message_state_change']] }),
          ),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page number of results to return.'),
          v.metadata({ examples: [1] }),
        ),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 20),
          v.description('The number of results per page. Must be between 1 and 250.'),
          v.metadata({ examples: [20] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/activity_log_event_types',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins',
    sValidator(
      'query',
      v.partial(
        v.object({
          display_avatar: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/:admin_id',
    sValidator(
      'param',
      v.object({
        admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admins/remove',
    sValidator(
      'query',
      v.object({
        admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_messages_admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_owner_admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_articles_author_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_conversations_admin_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        reassign_replies_teams: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  team_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.metadata({ examples: [789] }),
                  ),
                  assignee_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.metadata({ examples: [456] }),
                  ),
                }),
              ),
            ),
          ),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
