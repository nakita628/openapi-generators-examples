import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConversationItemSchema, V2DistributedClientInfoSchema } from '../components'

export const telephonyHandler = new Hono()
  .get(
    '/telephony/deviceInfos',
    describeRoute({
      description: 'Get the device infos of the requesting user\nOauthScopes: READ_USER_PROFILE',
      operationId: 'v2GetDeviceInfos',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(v.array(V2DistributedClientInfoSchema)) } },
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
            'application/json': { schema: resolver(v.array(ConversationItemSchema)) },
            'application/xml': { schema: resolver(v.array(ConversationItemSchema)) },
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
    validator(
      'param',
      v.object({ telephonyConversationId: v.pipe(v.string(), v.maxCodePoints(2048)) }),
    ),
    validator(
      'query',
      v.object({
        timestamp: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 9223372036854776000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(9223372036854776000),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        numberOfEntries: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        direction: v.optional(v.picklist(['AFTER', 'BEFORE', 'BOTH']), 'AFTER'),
        journalFilter: v.optional(
          v.picklist([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ]),
          'ALL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
