import { Elysia, t } from 'elysia'
import {
  BlankEnumSchema,
  CountryCodeEnumSchema,
  LanguageEnumSchema,
  NullEnumSchema,
  RegistrationSchema,
  RegistrationAccountSchema,
  RegistrationUserSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../../components/schemas'
import { RegisterModel } from './model'

export const register = new Elysia()
  .model({
    BlankEnum: BlankEnumSchema,
    CountryCodeEnum: CountryCodeEnumSchema,
    LanguageEnum: LanguageEnumSchema,
    NullEnum: NullEnumSchema,
    Registration: RegistrationSchema,
    RegistrationAccount: RegistrationAccountSchema,
    RegistrationUser: RegistrationUserSchema,
    TimezoneEnum: TimezoneEnumSchema,
    Type21dEnum: Type21dEnumSchema,
  })
  .post('/register', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RegisterModel.register_createQuery,
    body: 'Registration',
    response: { 201: t.Void() },
    detail: { tags: ['register'], operationId: 'register_create' },
  })
