import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
  describeRoute({
    operationId: 'register_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(RegistrationSchema) },
          'application/xlsx; version=2.4.13': { schema: resolver(RegistrationSchema) },
        },
        description: '',
      },
    },
    tags: ['register'],
  }),
  validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
  validator('json', RegistrationSchema),
  validator(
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
