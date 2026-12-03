import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  API2ControllersWebAPIMeControllerPreferenceOptionsSchema,
  API2ModelsBigOvenUserSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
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
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me.',
      tags: ['Me'],
    }),
    validator('json', toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Accounting: Type.Optional(
              Type.Object(
                {
                  CreditBalance: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  MemberSince: Type.Optional(Type.String({ format: 'date-time', description: '' })),
                  PremiumExpiryDate: Type.Optional(
                    Type.String({ format: 'date-time', description: '' }),
                  ),
                  UserLevel: Type.Optional(Type.String({ description: '' })),
                },
                { description: '' },
              ),
            ),
            BOAuthToken: Type.Optional(
              Type.String({ description: 'The user-specific authentication token' }),
            ),
            LastChangeLogID: Type.Optional(Type.String({ description: 'Last change log' })),
            Personal: Type.Optional(
              Type.Object(
                {
                  Email: Type.Optional(Type.String({ description: '' })),
                  Location: Type.Optional(
                    Type.Object(
                      {
                        City: Type.Optional(Type.String({ description: '' })),
                        Country: Type.Optional(Type.String({ description: '' })),
                        DMA: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { description: '' },
                    ),
                  ),
                },
                { description: 'Personal level info -- email, location, etc.' },
              ),
            ),
            Preferences: Type.Optional(API2ModelsPreferenceSchema),
            Profile: Type.Optional(
              Type.Object(
                {
                  AboutMe: Type.Optional(Type.String({ description: '' })),
                  BackgroundUrl: Type.Optional(Type.String({ description: '' })),
                  Counts: Type.Optional(
                    Type.Object(
                      {
                        AddedCount: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        FollowersCount: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        FollowingCount: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        PrivateRecipeCount: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        PublicRecipeCount: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                        TotalRecipes: Type.Optional(
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      },
                      { description: '' },
                    ),
                  ),
                  FirstName: Type.Optional(Type.String({ description: '' })),
                  FullName: Type.Optional(Type.String({ description: '' })),
                  HomeUrl: Type.Optional(Type.String({ description: '' })),
                  LastName: Type.Optional(Type.String({ description: '' })),
                  PhotoUrl: Type.Optional(Type.String({ description: '' })),
                  UserID: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  UserName: Type.Optional(Type.String({ description: '' })),
                },
                { description: '' },
              ),
            ),
          },
          { description: 'An API2 wrapper object for a user' },
        ),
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
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me personal.',
      tags: ['Me'],
    }),
    validator('json', toStandardSchemaV1(API2ModelsPersonalSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            Email: Type.Optional(Type.String({ description: '' })),
            Location: Type.Optional(
              Type.Object(
                {
                  City: Type.Optional(Type.String({ description: '' })),
                  Country: Type.Optional(Type.String({ description: '' })),
                  DMA: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                { description: '' },
              ),
            ),
          },
          { description: 'Personal level info -- email, location, etc.' },
        ),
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
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me preferences.',
      tags: ['Me'],
    }),
    validator('json', toStandardSchemaV1(API2ModelsPreferenceSchema)),
    validator('form', toStandardSchemaV1(API2ModelsPreferenceSchema)),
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
                toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(API2ControllersWebAPIMeControllerPreferenceOptionsSchema),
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
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Puts me.',
      tags: ['Me'],
    }),
    validator('json', toStandardSchemaV1(API2ModelsProfileSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            AboutMe: Type.Optional(Type.String({ description: '' })),
            BackgroundUrl: Type.Optional(Type.String({ description: '' })),
            Counts: Type.Optional(
              Type.Object(
                {
                  AddedCount: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  FollowersCount: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  FollowingCount: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  PrivateRecipeCount: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  PublicRecipeCount: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  TotalRecipes: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                },
                { description: '' },
              ),
            ),
            FirstName: Type.Optional(Type.String({ description: '' })),
            FullName: Type.Optional(Type.String({ description: '' })),
            HomeUrl: Type.Optional(Type.String({ description: '' })),
            LastName: Type.Optional(Type.String({ description: '' })),
            PhotoUrl: Type.Optional(Type.String({ description: '' })),
            UserID: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            UserName: Type.Optional(Type.String({ description: '' })),
          },
          { description: '' },
        ),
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
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(API2ModelsBigOvenUserSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Skinnies this instance.',
      tags: ['Me'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
