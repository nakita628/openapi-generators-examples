import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
  API2ModelsBigOvenUserSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
} from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      deprecated: false,
      operationId: 'Me_Index',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'application/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Indexes this instance.',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me',
    describeRoute({
      deprecated: false,
      operationId: 'Me_PutMe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'application/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me.',
      tags: ['Me'],
    }),
    validator('json', API2ModelsBigOvenUserSchema),
    validator(
      'form',
      type({
        'Accounting?': type({
          'CreditBalance?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe(''),
          'MemberSince?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(''),
          'PremiumExpiryDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(''),
          'UserLevel?': type('string').describe(''),
        }).describe(''),
        'BOAuthToken?': type('string').describe('The user-specific authentication token'),
        'LastChangeLogID?': type('string').describe('Last change log'),
        'Personal?': type({
          'Email?': type('string').describe(''),
          'Location?': type({
            'City?': type('string').describe(''),
            'Country?': type('string').describe(''),
            'DMA?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(''),
          }).describe(''),
        }).describe('Personal level info -- email, location, etc.'),
        'Preferences?': API2ModelsPreferenceSchema,
        'Profile?': type({
          'AboutMe?': type('string').describe(''),
          'BackgroundUrl?': type('string').describe(''),
          'Counts?': type({
            'AddedCount?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(''),
            'FollowersCount?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(''),
            'FollowingCount?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(''),
            'PrivateRecipeCount?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(''),
            'PublicRecipeCount?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(''),
            'TotalRecipes?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(''),
          }).describe(''),
          'FirstName?': type('string').describe(''),
          'FullName?': type('string').describe(''),
          'HomeUrl?': type('string').describe(''),
          'LastName?': type('string').describe(''),
          'PhotoUrl?': type('string').describe(''),
          'UserID?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'UserName?': type('string').describe(''),
        }).describe(''),
      }).describe('An API2 wrapper object for a user'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/personal',
    describeRoute({
      deprecated: false,
      operationId: 'Me_PutMePersonal',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'application/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me personal.',
      tags: ['Me'],
    }),
    validator('json', API2ModelsPersonalSchema),
    validator(
      'form',
      type({
        'Email?': type('string').describe(''),
        'Location?': type({
          'City?': type('string').describe(''),
          'Country?': type('string').describe(''),
          'DMA?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe(''),
        }).describe(''),
      }).describe('Personal level info -- email, location, etc.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/preferences',
    describeRoute({
      deprecated: false,
      operationId: 'Me_PutMePreferences',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'application/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me preferences.',
      tags: ['Me'],
    }),
    validator('json', API2ModelsPreferenceSchema),
    validator('form', API2ModelsPreferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/preferences/options',
    describeRoute({
      deprecated: false,
      operationId: 'Me_GetOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
            },
            'application/xml': {
              schema: resolver(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
            },
            'text/json': {
              schema: resolver(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
            },
            'text/xml': {
              schema: resolver(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the options.',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/profile',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'application/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me.',
      tags: ['Me'],
    }),
    validator('json', API2ModelsProfileSchema),
    validator(
      'form',
      type({
        'AboutMe?': type('string').describe(''),
        'BackgroundUrl?': type('string').describe(''),
        'Counts?': type({
          'AddedCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'FollowersCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'FollowingCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'PrivateRecipeCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'PublicRecipeCount?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
          'TotalRecipes?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(''),
        }).describe(''),
        'FirstName?': type('string').describe(''),
        'FullName?': type('string').describe(''),
        'HomeUrl?': type('string').describe(''),
        'LastName?': type('string').describe(''),
        'PhotoUrl?': type('string').describe(''),
        'UserID?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'UserName?': type('string').describe(''),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/skinny',
    describeRoute({
      deprecated: false,
      operationId: 'Me_Skinny',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'application/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/json': { schema: resolver(API2ModelsBigOvenUserSchema) },
            'text/xml': { schema: resolver(API2ModelsBigOvenUserSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Skinnies this instance.',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
