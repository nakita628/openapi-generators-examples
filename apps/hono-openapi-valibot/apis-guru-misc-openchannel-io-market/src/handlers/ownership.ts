import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        appId: v.string(),
        userId: v.string(),
        modelId: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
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
    validator('param', v.object({ ownershipId: v.string() })),
    validator(
      'query',
      v.object({
        userId: v.string(),
        cancelOwnership: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        customData: v.optional(v.string()),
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
    validator('param', v.object({ ownershipId: v.string() })),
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
    validator('param', v.object({ ownershipId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          customData: v.string(),
          expires: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
    validator('param', v.object({ ownershipId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          customData: v.string(),
          expires: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
