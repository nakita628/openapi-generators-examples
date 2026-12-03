import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConversationItemSchema, V2DistributedClientInfoSchema } from '../components'

export const telephonyHandler = new Hono()
  .get(
    '/telephony/deviceInfos',
    describeRoute({
      description: 'Get the device infos of the requesting user\nOauthScopes: READ_USER_PROFILE',
      operationId: 'v2GetDeviceInfos',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(V2DistributedClientInfoSchema)) } },
          description: 'Device infos successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_USER_PROFILE'] }],
      summary: 'Get devices infos',
      tags: ['Telephony'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony/telephonyConversationId',
    describeRoute({
      description:
        'Get telephony conversation id for requesting client\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'v2GetTelephonyConversationId',
      responses: {
        '200': { description: 'Telephony conversation id successfully retrieved' },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Get telephony conversation id',
      tags: ['Telephony'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/telephony/:telephonyConversationId/journal',
    describeRoute({
      description: 'Get telephony journal\nOauthScopes: READ_CONVERSATIONS',
      operationId: 'getJournalEntries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ConversationItemSchema)) },
            'application/xml': { schema: resolver(z.array(ConversationItemSchema)) },
          },
          description: 'Journal successfully retrieved',
        },
        '401': { description: 'The authentication was not successful' },
        '500': {
          description:
            'The server encountered an internal error and the operation could not be completed.',
        },
        '503': { description: 'The server is currently unable to receive requests.' },
      },
      security: [{ oauth: ['ALL', 'READ_CONVERSATIONS'] }],
      summary: 'Get journal',
      tags: ['Telephony'],
    }),
    validator('param', z.object({ telephonyConversationId: z.string().max(2048) })),
    validator(
      'query',
      z.object({
        timestamp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(9223372036854776000),
          )
          .default(0)
          .exactOptional(),
        numberOfEntries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        direction: z.enum(['AFTER', 'BEFORE', 'BOTH']).default('AFTER').exactOptional(),
        journalFilter: z
          .enum([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ])
          .default('ALL')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
