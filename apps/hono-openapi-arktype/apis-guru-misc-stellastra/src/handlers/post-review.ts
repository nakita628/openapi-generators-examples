import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const postReviewHandler = new Hono().post(
  '/post-review',
  describeRoute({
    externalDocs: { url: 'https://stellastra.com/docs/api' },
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ 'data?': 'string' }).describe('')) },
        },
        description:
          'A response code of 200 means the request was succesful, and the user has been sent an email confirming their review.',
        headers: {},
        links: {},
        'x-last-modified': 1669809732680,
      },
      '400': {
        content: {
          'application/json': { schema: resolver(type({ 'data?': 'string' }).describe('')) },
        },
        description:
          "A status code of 400 is returned when a required parameter is mising, such as 'rating' or 'user_email'.",
        'x-last-modified': 1669809863611,
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': 'string' }).describe(
                'This can appear because the authorization header is missing or malformed, or becuse the auth email and key pair is not authorized.',
              ),
            ),
          },
        },
        description:
          'This can appear because the authorization header is missing or malformed, or because the auth email and key pair is not authorized.',
        'x-last-modified': 1669809757498,
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': 'string' }).describe(
                "The 403 response can have many detailed response messages related to the user's email address validation",
              ),
            ),
          },
        },
        description:
          "The 403 response can have many detailed response messages related to the user's email address validation",
        'x-last-modified': 1669809757498,
      },
    },
    summary: "Posts the user's review to Stellastra",
    tags: [],
  }),
  validator(
    'query',
    type({
      user_email: type('string').describe(
        "User's email must exist and must not use a professional domain (I.E., not from a free service).",
      ),
      'user_name?': 'string',
      rating: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3 | 4 | 5'),
    }),
  ),
  validator(
    'json',
    type({ rating: 'number.integer', user_email: 'string', 'user_name?': 'string' }).describe(
      'The user_email must use a professional domain, free domains are not supported. ',
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
