import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z
        .object({
          Accounting: z
            .object({
              CreditBalance: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: '' })
                .exactOptional(),
              MemberSince: z.iso
                .datetime({ offset: true })
                .meta({ description: '' })
                .exactOptional(),
              PremiumExpiryDate: z.iso
                .datetime({ offset: true })
                .meta({ description: '' })
                .exactOptional(),
              UserLevel: z.string().meta({ description: '' }).exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          BOAuthToken: z
            .string()
            .meta({ description: 'The user-specific authentication token' })
            .exactOptional(),
          LastChangeLogID: z.string().meta({ description: 'Last change log' }).exactOptional(),
          Personal: z
            .object({
              Email: z.string().meta({ description: '' }).exactOptional(),
              Location: z
                .object({
                  City: z.string().meta({ description: '' }).exactOptional(),
                  Country: z.string().meta({ description: '' }).exactOptional(),
                  DMA: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.int32(),
                    )
                    .meta({ description: '' })
                    .exactOptional(),
                })
                .meta({ description: '' })
                .exactOptional(),
            })
            .meta({ description: 'Personal level info -- email, location, etc.' })
            .exactOptional(),
          Preferences: API2ModelsPreferenceSchema.exactOptional(),
          Profile: z
            .object({
              AboutMe: z.string().meta({ description: '' }).exactOptional(),
              BackgroundUrl: z.string().meta({ description: '' }).exactOptional(),
              Counts: z
                .object({
                  AddedCount: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({ description: '' })
                    .exactOptional(),
                  FollowersCount: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({ description: '' })
                    .exactOptional(),
                  FollowingCount: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({ description: '' })
                    .exactOptional(),
                  PrivateRecipeCount: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({ description: '' })
                    .exactOptional(),
                  PublicRecipeCount: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({ description: '' })
                    .exactOptional(),
                  TotalRecipes: z.coerce
                    .bigint()
                    .pipe(z.int64())
                    .meta({ description: '' })
                    .exactOptional(),
                })
                .meta({ description: '' })
                .exactOptional(),
              FirstName: z.string().meta({ description: '' }).exactOptional(),
              FullName: z.string().meta({ description: '' }).exactOptional(),
              HomeUrl: z.string().meta({ description: '' }).exactOptional(),
              LastName: z.string().meta({ description: '' }).exactOptional(),
              PhotoUrl: z.string().meta({ description: '' }).exactOptional(),
              UserID: z.coerce.bigint().pipe(z.int64()).meta({ description: '' }).exactOptional(),
              UserName: z.string().meta({ description: '' }).exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
        })
        .meta({ description: 'An API2 wrapper object for a user' }),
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
      z
        .object({
          Email: z.string().meta({ description: '' }).exactOptional(),
          Location: z
            .object({
              City: z.string().meta({ description: '' }).exactOptional(),
              Country: z.string().meta({ description: '' }).exactOptional(),
              DMA: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: '' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
        })
        .meta({ description: 'Personal level info -- email, location, etc.' }),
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
      z
        .object({
          AboutMe: z.string().meta({ description: '' }).exactOptional(),
          BackgroundUrl: z.string().meta({ description: '' }).exactOptional(),
          Counts: z
            .object({
              AddedCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              FollowersCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              FollowingCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              PrivateRecipeCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              PublicRecipeCount: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
              TotalRecipes: z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ description: '' })
                .exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          FirstName: z.string().meta({ description: '' }).exactOptional(),
          FullName: z.string().meta({ description: '' }).exactOptional(),
          HomeUrl: z.string().meta({ description: '' }).exactOptional(),
          LastName: z.string().meta({ description: '' }).exactOptional(),
          PhotoUrl: z.string().meta({ description: '' }).exactOptional(),
          UserID: z.coerce.bigint().pipe(z.int64()).meta({ description: '' }).exactOptional(),
          UserName: z.string().meta({ description: '' }).exactOptional(),
        })
        .meta({ description: '' }),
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
