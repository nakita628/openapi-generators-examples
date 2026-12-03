import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApplicationsApiUsageSchema, ApplicationsApplicationSchema } from '../components'

export const appHandler = new Hono()
  .get(
    '/App/ApiUsage/:applicationId/',
    describeRoute({
      deprecated: false,
      description:
        'Get API usage by application for time frame specified. You can go as far back as 30 days ago, and can ask for up to a 48 hour window of time in a single request. You must be authenticated with at least the ReadUserData permission to access this endpoint.',
      operationId: 'App.GetApplicationApiUsage',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ApplicationsApiUsageSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadUserData'] }],
      tags: ['App'],
    }),
    validator(
      'param',
      type({
        applicationId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/App/FirstParty/',
    describeRoute({
      deprecated: false,
      description: 'Get list of applications created by Bungie.',
      operationId: 'App.GetBungieApplications',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type(ApplicationsApplicationSchema).array(),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['App'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
