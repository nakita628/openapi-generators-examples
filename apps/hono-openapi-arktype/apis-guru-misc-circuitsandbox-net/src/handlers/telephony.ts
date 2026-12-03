import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConversationItemSchema, V2DistributedClientInfoSchema } from '../components'

export const telephonyHandler = new Hono()
  .get(
    '/telephony/deviceInfos',
    describeRoute({
      description: 'Get the device infos of the requesting user\nOauthScopes: READ_USER_PROFILE',
      operationId: 'v2GetDeviceInfos',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(V2DistributedClientInfoSchema).array()) } },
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
            'application/json': { schema: resolver(type(ConversationItemSchema).array()) },
            'application/xml': { schema: resolver(type(ConversationItemSchema).array()) },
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
      type({
        telephonyConversationId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'timestamp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 9223372036854776000'),
        'numberOfEntries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100'),
        'direction?': "'AFTER' | 'BEFORE' | 'BOTH'",
        'journalFilter?':
          "'ALL' | 'MISSED' | 'DIALED' | 'RECEIVED' | 'DIVERTED' | 'VOICEMAILS' | 'UNHERAD_VOICEMAILS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
