import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.record(
                  z.string(),
                  z
                    .array(
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                    )
                    .length(2),
                ),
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
      z.object({
        timestamp: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64())
              .nullable()
              .meta({
                description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
              }),
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.record(z.string(), z.string())),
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
          content: { 'application/json': { schema: resolver(z.array(ChannelUnreadSchema)) } },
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
