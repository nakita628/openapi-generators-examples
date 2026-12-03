import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('json', API2ModelsBigOvenUserSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/personal',
    tbValidator('json', API2ModelsPersonalSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/preferences',
    tbValidator('json', API2ModelsPreferenceSchema),
    tbValidator('form', API2ModelsPreferenceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/me/preferences/options', (c) => { throw new Error('Not implemented') })
  .put(
    '/me/profile',
    tbValidator('json', API2ModelsProfileSchema),
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/me/skinny', (c) => { throw new Error('Not implemented') })
