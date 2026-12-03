import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionNotificationExportsHandler = new Hono()
  .post(
    '/action_notification_exports',
    sValidator(
      'form',
      type({
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End date/time of export range.'),
        'query_folder?': type('string').describe(
          'Return notifications that were triggered by actions in this folder.',
        ),
        'query_message?': type('string').describe(
          'Error message associated with the request, if any.',
        ),
        'query_path?': type('string').describe(
          'Return notifications that were triggered by actions on this specific path.',
        ),
        'query_request_method?': type('string').describe(
          'The HTTP request method used by the webhook.',
        ),
        'query_request_url?': type('string').describe('The target webhook URL.'),
        'query_status?': type('string').describe(
          'The HTTP status returned from the server in response to the webhook request.',
        ),
        'query_success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
          ),
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start date/time of export range.'),
        'user_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("User ID.  Provide a value of `0` to operate the current session's user."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action_notification_exports/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
