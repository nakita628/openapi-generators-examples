import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me.',
      tags: ['Me'],
    }),
    validator('json', Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              CreditBalance: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: '' }),
              ),
              MemberSince: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: '' }),
              ),
              PremiumExpiryDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: '' }),
              ),
              UserLevel: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            }).annotate({ description: '' }),
          ),
          BOAuthToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user-specific authentication token' }),
          ),
          LastChangeLogID: Schema.optionalKey(
            Schema.String.annotate({ description: 'Last change log' }),
          ),
          Personal: Schema.optionalKey(
            Schema.Struct({
              Email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              Location: Schema.optionalKey(
                Schema.Struct({
                  City: Schema.optionalKey(Schema.String.annotate({ description: '' })),
                  Country: Schema.optionalKey(Schema.String.annotate({ description: '' })),
                  DMA: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({ description: '' }),
                  ),
                }).annotate({ description: '' }),
              ),
            }).annotate({ description: 'Personal level info -- email, location, etc.' }),
          ),
          Preferences: Schema.optionalKey(API2ModelsPreferenceSchema),
          Profile: Schema.optionalKey(
            Schema.Struct({
              AboutMe: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              BackgroundUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              Counts: Schema.optionalKey(
                Schema.Struct({
                  AddedCount: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: '' }),
                  ),
                  FollowersCount: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: '' }),
                  ),
                  FollowingCount: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: '' }),
                  ),
                  PrivateRecipeCount: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: '' }),
                  ),
                  PublicRecipeCount: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: '' }),
                  ),
                  TotalRecipes: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ).annotate({ description: '' }),
                  ),
                }).annotate({ description: '' }),
              ),
              FirstName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              FullName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              HomeUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              LastName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              PhotoUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              UserID: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ description: '' }),
              ),
              UserName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
            }).annotate({ description: '' }),
          ),
        }).annotate({ description: 'An API2 wrapper object for a user' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me personal.',
      tags: ['Me'],
    }),
    validator('json', Schema.toStandardSchemaV1(API2ModelsPersonalSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          Location: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              Country: Schema.optionalKey(Schema.String.annotate({ description: '' })),
              DMA: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: '' }),
              ),
            }).annotate({ description: '' }),
          ),
        }).annotate({ description: 'Personal level info -- email, location, etc.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me preferences.',
      tags: ['Me'],
    }),
    validator('json', Schema.toStandardSchemaV1(API2ModelsPreferenceSchema)),
    validator('form', Schema.toStandardSchemaV1(API2ModelsPreferenceSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
              ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me.',
      tags: ['Me'],
    }),
    validator('json', Schema.toStandardSchemaV1(API2ModelsProfileSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AboutMe: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          BackgroundUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          Counts: Schema.optionalKey(
            Schema.Struct({
              AddedCount: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ description: '' }),
              ),
              FollowersCount: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ description: '' }),
              ),
              FollowingCount: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ description: '' }),
              ),
              PrivateRecipeCount: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ description: '' }),
              ),
              PublicRecipeCount: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ description: '' }),
              ),
              TotalRecipes: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ).annotate({ description: '' }),
              ),
            }).annotate({ description: '' }),
          ),
          FirstName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          FullName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          HomeUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          LastName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          PhotoUrl: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          UserID: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: '' }),
          ),
          UserName: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }).annotate({ description: '' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Skinnies this instance.',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
