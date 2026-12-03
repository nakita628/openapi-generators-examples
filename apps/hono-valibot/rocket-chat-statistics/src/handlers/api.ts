import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/statistics.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statistics',
    sValidator(
      'query',
      v.partial(
        v.object({
          refresh: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statistics.telemetry',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        params: v.pipe(
          v.array(
            v.object({
              eventName: v.pipe(
                v.picklist(['slashCommandsStats', 'updateCounter']),
                v.description('The event type. Either `slashCommandsStats` or `updateCounter`.'),
                v.metadata({ examples: ['slashCommandsStats'] }),
              ),
              timestamp: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The time the event happened, as a Unix timestamp in milliseconds.',
                  ),
                  v.metadata({ examples: [1759920000000] }),
                ),
              ),
              command: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  ),
                  v.metadata({ examples: ['jitsi'] }),
                ),
              ),
              settingsId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  ),
                  v.metadata({ examples: ['Engagement_Dashboard_Load_Count'] }),
                ),
              ),
            }),
          ),
          v.description('The list of telemetry events to send. Each event is an object.'),
          v.metadata({ examples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/new-users',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/active-users',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/hourly-data',
    sValidator('query', v.object({ start: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/weekly-data',
    sValidator('query', v.object({ start: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/messages-sent',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/origin',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
    sValidator('query', v.object({ start: v.string(), end: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/channels/list',
    sValidator(
      'query',
      v.object({
        start: v.string(),
        end: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
