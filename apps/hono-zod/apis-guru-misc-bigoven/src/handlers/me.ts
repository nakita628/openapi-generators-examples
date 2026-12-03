import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  API2ModelsBigOvenUserSchema,
  API2ModelsPersonalSchema,
  API2ModelsPreferenceSchema,
  API2ModelsProfileSchema,
} from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .put(
    '/me',
    sValidator('json', API2ModelsBigOvenUserSchema),
    sValidator(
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
    sValidator('json', API2ModelsPersonalSchema),
    sValidator(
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
    sValidator('json', API2ModelsPreferenceSchema),
    sValidator('form', API2ModelsPreferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/me/preferences/options', (c) => { throw new Error('Not implemented') })
  .put(
    '/me/profile',
    sValidator('json', API2ModelsProfileSchema),
    sValidator(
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
  .get('/me/skinny', (c) => { throw new Error('Not implemented') })
