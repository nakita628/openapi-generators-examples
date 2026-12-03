import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const postReviewHandler = new Hono().post(
  '/post-review',
  describeRoute({
    externalDocs: { url: 'https://stellastra.com/docs/api' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Review posted successfully'] }),
                    ),
                  }),
                ),
                v.description(''),
                v.metadata({ examples: [{ data: 'Review posted successfully' }] }),
              ),
            ),
          },
        },
        description:
          'A response code of 200 means the request was succesful, and the user has been sent an email confirming their review.',
        headers: {},
        links: {},
        'x-last-modified': 1669809732680,
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.partial(
                  v.object({
                    data: v.pipe(v.string(), v.metadata({ examples: ["'user_email' is missing"] })),
                  }),
                ),
                v.description(''),
                v.metadata({ examples: [{ data: "'user_email' is missing" }] }),
              ),
            ),
          },
        },
        description:
          "A status code of 400 is returned when a required parameter is mising, such as 'rating' or 'user_email'.",
        'x-last-modified': 1669809863611,
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['Not authorized, authorization header missing or malformed'],
                      }),
                    ),
                  }),
                ),
                v.description(
                  'This can appear because the authorization header is missing or malformed, or becuse the auth email and key pair is not authorized.',
                ),
                v.metadata({
                  examples: [{ data: 'Not authorized, authorization header missing or malformed' }],
                }),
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
              v.pipe(
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.string(),
                      v.metadata({ examples: ["The syntax of the user's email is invalid."] }),
                    ),
                  }),
                ),
                v.description(
                  "The 403 response can have many detailed response messages related to the user's email address validation",
                ),
                v.metadata({ examples: [{ data: "The syntax of the user's email is invalid." }] }),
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
    v.object({
      user_email: v.pipe(
        v.string(),
        v.description(
          "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        ),
      ),
      user_name: v.optional(v.string()),
      rating: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
      ),
    }),
  ),
  validator(
    'json',
    v.pipe(
      v.object({
        rating: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        user_email: v.pipe(v.string(), v.metadata({ examples: ['johnsmith@usercompanyxyz.com'] })),
        user_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John'] }))),
      }),
      v.description(
        'The user_email must use a professional domain, free domains are not supported. ',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
