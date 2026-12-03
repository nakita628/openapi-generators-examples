import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mmsHandler = new Hono()
  .put('/mms/cancel-all', (c) => { throw new Error('Not implemented') })
  .get(
    '/mms/history/export?filename=:filename',
    sValidator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/history?q=:q&order_by=:order_by&date_from=:date_from&date_to=:date_to',
    sValidator(
      'param',
      v.object({ q: v.string(), order_by: v.string(), date_from: v.string(), date_to: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              ),
            ),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mms/receipts', (c) => { throw new Error('Not implemented') })
  .put('/mms/receipts-read', (c) => { throw new Error('Not implemented') })
  .get(
    '/mms/receipts/:message_id',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.pipe(v.string(), v.description('Your message.')),
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          from: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The number to send from. Either leave blank or use a ClickSend number only.',
              ),
            ),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              ),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mms/:message_id/cancel',
    sValidator('param', v.object({ message_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
