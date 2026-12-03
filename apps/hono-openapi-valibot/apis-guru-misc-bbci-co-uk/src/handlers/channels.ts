import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const channelsHandler = new Hono()
  .get(
    '/channels',
    describeRoute({
      description: 'Get the list of all the channels TV & iPlayer.',
      operationId: 'Get_Channels_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List all the channels.',
      tags: ['Channels'],
    }),
    validator(
      'query',
      v.object({
        region: v.optional(v.string()),
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/broadcasts',
    describeRoute({
      description: 'Get broadcasts by channel',
      operationId: 'Get_Broadcasts by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get broadcasts by channel',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', v.object({ channel: v.string() })),
    validator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        from: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/highlights',
    describeRoute({
      description: 'Get the editorial highlights of a given channel in TV & iPlayer.',
      operationId: 'Get_Highlights by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'List the highlights for a channel.',
      tags: ['Channels'],
    }),
    validator('param', v.object({ channel: v.string() })),
    validator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        live: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/programmes',
    describeRoute({
      description: 'Get programmes by channel',
      operationId: 'Get_Programmes by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programmes by channel',
      tags: ['Programmes (TLEOs)'],
    }),
    validator('param', v.object({ channel: v.string() })),
    validator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
        page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel/schedule/:date',
    describeRoute({
      description: 'Get schedule by channel',
      operationId: 'Get_Schedule by channel_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get schedule by channel',
      tags: ['Channels'],
    }),
    validator('param', v.object({ channel: v.string(), date: v.string() })),
    validator(
      'query',
      v.object({
        lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
        availability: v.optional(v.picklist(['all', 'available']), 'available'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
