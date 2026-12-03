import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PartialProfileResponse, ProfileResponse } from '../components'

export const profileHandler = new Hono()
  .get(
    '/profile',
    describeRoute({
      description: 'Returns status of member',
      responses: { '200': PartialProfileResponse },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator('query', type({ 'Contract?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile',
    describeRoute({
      description: 'create infos of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'modify infos of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'modify email of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      type(type({ 'Email?': 'string' })).or(
        type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/profile/id-file',
    describeRoute({
      description: 'Returns status of member',
      responses: { '200': ProfileResponse },
    }),
    validator('query', type({ 'Contract?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/profile/mobile',
    describeRoute({
      description: 'modify mobile of profile',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['owner'] }],
    }),
    validator(
      'json',
      type(type({ 'Mobile?': 'string' })).or(
        type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
