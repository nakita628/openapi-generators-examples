import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const profileHandler = new Hono()
  .get('/profile', sValidator('query', type({ 'Contract?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/profile',
    sValidator(
      'json',
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
    sValidator(
      'form',
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': 'File',
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile',
    sValidator(
      'json',
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
    sValidator(
      'form',
      type({
        'Birth?': type({
          'City?': 'string',
          'Country?': 'string',
          'Date?': 'string',
          'ZipCode?': 'string',
        }),
        'BirthName?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'IDFile?': 'File',
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/email',
    sValidator(
      'json',
      type(type({ 'Email?': 'string' })).or(
        type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/profile/id-file', sValidator('query', type({ 'Contract?': 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/profile/mobile',
    sValidator(
      'json',
      type(type({ 'Mobile?': 'string' })).or(
        type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
