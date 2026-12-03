import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        region: z.string().exactOptional(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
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
    validator('param', z.object({ channel: z.string() })),
    validator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
        per_page: z.coerce.bigint().pipe(z.int64()),
        from: z.string().exactOptional(),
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
    validator('param', z.object({ channel: z.string() })),
    validator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        live: z.stringbool().exactOptional(),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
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
    validator('param', z.object({ channel: z.string() })),
    validator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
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
    validator('param', z.object({ channel: z.string(), date: z.string() })),
    validator(
      'query',
      z.object({
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
