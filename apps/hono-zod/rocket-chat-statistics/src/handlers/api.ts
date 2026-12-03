import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/statistics.list',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statistics',
    sValidator(
      'query',
      z.object({
        refresh: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statistics.telemetry',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        params: z
          .array(
            z.object({
              eventName: z
                .enum(['slashCommandsStats', 'updateCounter'])
                .meta({
                  description: 'The event type. Either `slashCommandsStats` or `updateCounter`.',
                  examples: ['slashCommandsStats'],
                }),
              timestamp: z
                .number()
                .meta({
                  description: 'The time the event happened, as a Unix timestamp in milliseconds.',
                  examples: [1759920000000],
                })
                .exactOptional(),
              command: z
                .string()
                .meta({
                  description:
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  examples: ['jitsi'],
                })
                .exactOptional(),
              settingsId: z
                .string()
                .meta({
                  description:
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  examples: ['Engagement_Dashboard_Load_Count'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'The list of telemetry events to send. Each event is an object.',
            examples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/new-users',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/active-users',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/hourly-data',
    sValidator('query', z.object({ start: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/weekly-data',
    sValidator('query', z.object({ start: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/messages-sent',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/origin',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
    sValidator('query', z.object({ start: z.string(), end: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/channels/list',
    sValidator(
      'query',
      z.object({
        start: z.string(),
        end: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
