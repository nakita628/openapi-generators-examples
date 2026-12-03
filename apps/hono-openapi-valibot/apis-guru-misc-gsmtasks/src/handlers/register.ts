import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
  validator('json', RegistrationSchema),
  validator(
    'form',
    v.object({
      account: v.object({
        country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        language: v.optional(LanguageEnumSchema),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        timezone: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                TimezoneEnumSchema,
                BlankEnumSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      }),
      token: v.pipe(v.string(), v.metadata({ readOnly: true })),
      user: RegistrationUserSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
