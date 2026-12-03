import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const adminsHandler = new Hono()
  .put(
    '/admins/:admin_id/away',
    sValidator(
      'param',
      z.object({
        admin_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        away_mode_enabled: z
          .boolean()
          .meta({
            description:
              'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
            examples: [true],
          }),
        away_mode_reassign: z
          .boolean()
          .meta({
            description:
              'Set to "true" to assign any new conversation replies to your default inbox.',
            examples: [false],
          }),
        away_status_reason_id: z
          .int()
          .meta({
            description:
              "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
            examples: [12345],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/activity_logs',
    sValidator(
      'query',
      z.object({
        created_at_after: z.string().exactOptional(),
        created_at_before: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admins/activity_logs/search',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        created_at_after: z
          .int()
          .meta({
            description:
              'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
            examples: [1677253093],
          })
          .exactOptional(),
        created_at_before: z
          .int()
          .meta({
            description:
              'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
            examples: [1677861493],
          })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .meta({
            description:
              'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
            examples: [['app_name_change', 'message_state_change']],
          })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ description: 'The page number of results to return.', examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .min(1)
          .max(250)
          .default(20)
          .meta({
            description: 'The number of results per page. Must be between 1 and 250.',
            examples: [20],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/activity_log_event_types',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins',
    sValidator('query', z.object({ display_avatar: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admins/:admin_id',
    sValidator(
      'param',
      z.object({
        admin_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admins/remove',
    sValidator(
      'query',
      z.object({
        admin_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        reassign_messages_admin_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        reassign_owner_admin_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        reassign_articles_author_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        reassign_conversations_admin_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        reassign_replies_teams: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                team_id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ examples: [789] })
                  .exactOptional(),
                assignee_id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ examples: [456] })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
