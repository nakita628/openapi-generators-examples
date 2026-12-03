import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmailActivityResponseCommonFieldsSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessages: t.procedure
    .input(type({ query: 'string', 'limit?': 'number >= 1 & number <= 1000' }))
    .output(
      type({
        'messages?': type(
          type(EmailActivityResponseCommonFieldsSchema).and(
            type({
              'clicks_count?': type('number.integer').describe(
                'The number of times links in the message were clicked.',
              ),
              'last_event_time?': type('number.integer').describe(
                'A timestamp of the last event received for the specific message.',
              ),
              'opens_count?': type('number.integer').describe(
                'The number of times the message was opened.',
              ),
            }),
          ),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesDownload: t.procedure
    .input(type({ 'query?': 'string' }))
    .output(type({ 'message?': 'string', 'status?': "'pending'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesDownloadDownloadUuid: t.procedure
    .input(type({ download_uuid: 'string.uuid' }))
    .output(
      type({
        csv: type('string')
          .and(
            /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .describe(
            'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
          ),
        'presigned_url?': type('string.url').describe(
          'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMsgId: t.procedure
    .input(type({ msg_id: 'string' }))
    .output(
      type(EmailActivityResponseCommonFieldsSchema).and(
        type({
          api_key_id: type('string')
            .and(/^[A-Za-z0-9]+/)
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'The ID of the API Key used to authenticate the sending request for the message.',
            ),
          asm_group_id: type('number.integer >= 1').describe(
            'The unsubscribe group associated with this email.',
          ),
          categories: type('string[]').describe('Categories users associated to the message'),
          events: type(
            type({
              'attempt_num?': type('number.integer >= 1 & number.integer <= 10').describe(
                'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
              ),
              bounce_type: type("'soft' | 'hard'").describe(
                'Use to distinguish between types of bounces',
              ),
              event_name: type(
                "'bounced' | 'opened' | 'clicked' | 'processed' | 'dropped' | 'delivered' | 'deferred' | 'spam_report' | 'unsubscribe' | 'group_unsubscribe' | 'group_resubscribe'",
              ).describe('Name of event'),
              http_user_agent: type('string').describe(
                'Client recipient used to click or open message',
              ),
              mx_server: type('string').describe(
                'The MX server that received the email. For example, mx.gmail.com',
              ),
              processed: type('string').describe('The date when the event was processed'),
              'reason?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                )
                .describe(
                  'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                ),
              'url?': type('string')
                .and(
                  /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                )
                .describe('Used with "clicked" event to indicate which url the user clicked.'),
            }),
          )
            .array()
            .describe('List of events related to email message'),
          originating_ip: type('string.ip.v4').describe(
            'This is the IP of the user who sent the message.',
          ),
          outbound_ip: type('string.ip.v4').describe(
            'IP used to send to the remote Mail Transfer Agent.',
          ),
          outbound_ip_type: type("'dedicated' | 'shared'").describe(
            'Whether or not the outbound IP is dedicated vs shared',
          ),
          teammate: type('string')
            .and(/^$|^[A-Za-z0-9]+/)
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe("Teammate's username"),
          template_id: type('string').describe(
            'The ID associated with a Twilio SendGrid email template used to format the message.',
          ),
          unique_args: type('string').describe(
            'JSON hash of key-value pairs associated with the message.',
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
