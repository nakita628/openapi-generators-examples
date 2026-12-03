import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.pipe(
        v.partial(
          v.object({
            Accounting: v.pipe(
              v.partial(
                v.object({
                  CreditBalance: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(''),
                  ),
                  MemberSince: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(''),
                  ),
                  PremiumExpiryDate: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(''),
                  ),
                  UserLevel: v.pipe(v.string(), v.description('')),
                }),
              ),
              v.description(''),
            ),
            BOAuthToken: v.pipe(
              v.string(),
              v.description('The user-specific authentication token'),
            ),
            LastChangeLogID: v.pipe(v.string(), v.description('Last change log')),
            Personal: v.pipe(
              v.partial(
                v.object({
                  Email: v.pipe(v.string(), v.description('')),
                  Location: v.pipe(
                    v.partial(
                      v.object({
                        City: v.pipe(v.string(), v.description('')),
                        Country: v.pipe(v.string(), v.description('')),
                        DMA: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(''),
                        ),
                      }),
                    ),
                    v.description(''),
                  ),
                }),
              ),
              v.description('Personal level info -- email, location, etc.'),
            ),
            Preferences: API2ModelsPreferenceSchema,
            Profile: v.pipe(
              v.partial(
                v.object({
                  AboutMe: v.pipe(v.string(), v.description('')),
                  BackgroundUrl: v.pipe(v.string(), v.description('')),
                  Counts: v.pipe(
                    v.partial(
                      v.object({
                        AddedCount: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(''),
                        ),
                        FollowersCount: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(''),
                        ),
                        FollowingCount: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(''),
                        ),
                        PrivateRecipeCount: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(''),
                        ),
                        PublicRecipeCount: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(''),
                        ),
                        TotalRecipes: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(-9223372036854775808n),
                            v.maxValue(9223372036854775807n),
                          ),
                          v.description(''),
                        ),
                      }),
                    ),
                    v.description(''),
                  ),
                  FirstName: v.pipe(v.string(), v.description('')),
                  FullName: v.pipe(v.string(), v.description('')),
                  HomeUrl: v.pipe(v.string(), v.description('')),
                  LastName: v.pipe(v.string(), v.description('')),
                  PhotoUrl: v.pipe(v.string(), v.description('')),
                  UserID: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(''),
                  ),
                  UserName: v.pipe(v.string(), v.description('')),
                }),
              ),
              v.description(''),
            ),
          }),
        ),
        v.description('An API2 wrapper object for a user'),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            Email: v.pipe(v.string(), v.description('')),
            Location: v.pipe(
              v.partial(
                v.object({
                  City: v.pipe(v.string(), v.description('')),
                  Country: v.pipe(v.string(), v.description('')),
                  DMA: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(''),
                  ),
                }),
              ),
              v.description(''),
            ),
          }),
        ),
        v.description('Personal level info -- email, location, etc.'),
      ),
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
      v.pipe(
        v.partial(
          v.object({
            AboutMe: v.pipe(v.string(), v.description('')),
            BackgroundUrl: v.pipe(v.string(), v.description('')),
            Counts: v.pipe(
              v.partial(
                v.object({
                  AddedCount: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(''),
                  ),
                  FollowersCount: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(''),
                  ),
                  FollowingCount: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(''),
                  ),
                  PrivateRecipeCount: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(''),
                  ),
                  PublicRecipeCount: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(''),
                  ),
                  TotalRecipes: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    v.description(''),
                  ),
                }),
              ),
              v.description(''),
            ),
            FirstName: v.pipe(v.string(), v.description('')),
            FullName: v.pipe(v.string(), v.description('')),
            HomeUrl: v.pipe(v.string(), v.description('')),
            LastName: v.pipe(v.string(), v.description('')),
            PhotoUrl: v.pipe(v.string(), v.description('')),
            UserID: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description(''),
            ),
            UserName: v.pipe(v.string(), v.description('')),
          }),
        ),
        v.description(''),
      ),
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
