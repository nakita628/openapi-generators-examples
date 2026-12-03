import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BlankEnumSchema,
  CountryCodeEnumSchema,
  LanguageEnumSchema,
  RegistrationSchema,
  RegistrationUserSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../components'

export const registerHandler = new Hono().post(
  '/register/',
  sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
  sValidator('json', RegistrationSchema),
  sValidator(
    'form',
    z.object({
      account: z.object({
        country_code: z.union([CountryCodeEnumSchema, BlankEnumSchema]).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        language: LanguageEnumSchema.exactOptional(),
        name: z.string().max(100),
        timezone: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TimezoneEnumSchema,
                BlankEnumSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.literal(null)),
              ])
              .nullable(),
          )
          .exactOptional(),
        type: z.union([Type21dEnumSchema, BlankEnumSchema]).exactOptional(),
        url: z.url().meta({ readOnly: true }),
        website: z.string().max(200).exactOptional(),
      }),
      token: z.string().meta({ readOnly: true }),
      user: RegistrationUserSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
