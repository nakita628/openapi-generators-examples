import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'format?': "'json' | 'xlsx'" })),
  validator('json', RegistrationSchema),
  validator(
    'form',
    type({
      account: type({
        'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
        id: 'string.uuid',
        'language?': LanguageEnumSchema,
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'timezone?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                TimezoneEnumSchema,
                BlankEnumSchema,
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
        url: 'string.url',
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      }),
      token: 'string',
      user: RegistrationUserSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
