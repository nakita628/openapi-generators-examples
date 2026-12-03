import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OwnershipSchema, OwnershipPagesSchema } from '../components'

export const ownershipHandler = new Hono()
  .get(
    '/ownership',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(OwnershipPagesSchema) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of app licenses',
      tags: ['ownership : Find ownership'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/install',
    describeRoute({
      description:
        ' - This method is called on behalf of a user - This method requires either a modelId from the app or a custom model - User data and statistics are recorded when this method is called ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '402': {
          description: 'Payment Required - The App requires a user with pre-set payment details',
        },
        '404': { description: 'Not Found - The App is either restricted or was not found' },
        '409': {
          description:
            'Already Exists - The User already owns this app (or is already participating in a trial)',
        },
        '412': { description: "Payment Failed - The User's payment details are invalid" },
        default: { content: { '*/*': { schema: resolver(OwnershipSchema) } }, description: 'OK' },
      },
      summary: 'Aquires an app license for a user (installs app)',
      tags: ['ownership : Find ownership'],
    }),
    validator(
      'query',
      type({
        appId: 'string',
        userId: 'string',
        'modelId?': 'string',
        'model?': 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/uninstall/:ownershipId',
    describeRoute({
      description:
        ' - This method is called on behalf of a user - User data and statistics are recorded when this method is called ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App is not found' },
        '409': { description: 'App is not owned by this user' },
        default: { content: { '*/*': { schema: resolver(OwnershipSchema) } }, description: 'OK' },
      },
      summary: 'Uninstalls a license for a particular user and app (uninstalls app)',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', type({ ownershipId: 'string' })),
    validator(
      'query',
      type({
        userId: 'string',
        'cancelOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(OwnershipSchema) } }, description: 'OK' },
      },
      summary: 'Returns an ownership record',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', type({ ownershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(OwnershipSchema) } }, description: 'OK' },
      },
      summary: 'Updates an ownership record',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', type({ ownershipId: 'string' })),
    validator(
      'query',
      type({
        'customData?': 'string',
        'expires?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The ownership was not found' },
        default: { content: { '*/*': { schema: resolver(OwnershipSchema) } }, description: 'OK' },
      },
      summary: 'Updates ownership fields',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', type({ ownershipId: 'string' })),
    validator(
      'query',
      type({
        'customData?': 'string',
        'expires?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
