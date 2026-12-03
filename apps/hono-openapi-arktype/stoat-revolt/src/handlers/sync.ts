import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, OptionsFetchSettingsSchema, ChannelUnreadSchema } from '../components'

export const syncHandler = new Hono()
  .post(
    '/sync/settings/fetch',
    describeRoute({
      tags: ['Sync'],
      summary: 'Fetch Settings',
      description:
        'Fetch settings from server filtered by keys.\n\nThis will return an object with the requested keys, each value is a tuple of `(timestamp, value)`, the value is the previously uploaded data.',
      operationId: 'get_settings_fetch',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  '[string]': type(
                    type(
                      type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    ).array(),
                  ).and(type('unknown[] == 2')),
                }),
              ),
            },
          },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', OptionsFetchSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/settings/set',
    describeRoute({
      tags: ['Sync'],
      summary: 'Set Settings',
      description: 'Upload data to save to settings.',
      operationId: 'set_settings_set',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator(
      'query',
      type({
        'timestamp?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
        ),
      }),
    ),
    validator('json', type({ '[string]': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/unreads',
    describeRoute({
      tags: ['Sync'],
      summary: 'Fetch Unreads',
      description: 'Fetch information about unread state on channels.',
      operationId: 'get_unreads_unreads',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(type(ChannelUnreadSchema).array()) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
