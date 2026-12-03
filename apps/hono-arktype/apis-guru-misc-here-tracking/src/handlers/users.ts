import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get(
    '/users/v2/devices',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/v2/login',
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type({
        email: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The email address of the user'),
        password: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The password of the user'),
        'realm?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('A case-insensitive requested realm ID'),
      }).describe(
        "An object containing user's email address, password and (optionally) requested realm ID.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/refresh',
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type({
        accessToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The access token obtained in a previous login'),
        refreshToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The refresh token obtained in a previous login'),
      }).describe('An object containing an accessToken and a refreshToken'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/tokenExchange',
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type({
        accessToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('HERE Account user access token, obtained from login endpoint.'),
        scope: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
          ),
      }).describe(
        'An object containing user access token and requested scope of the access token.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/v2/version', (c) => { throw new Error('Not implemented') })
