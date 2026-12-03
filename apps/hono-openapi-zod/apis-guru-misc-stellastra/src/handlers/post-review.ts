import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const postReviewHandler = new Hono().post(
  '/post-review',
  describeRoute({
    externalDocs: { url: 'https://stellastra.com/docs/api' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  data: z
                    .string()
                    .meta({ examples: ['Review posted successfully'] })
                    .exactOptional(),
                })
                .meta({ description: '', examples: [{ data: 'Review posted successfully' }] }),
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
              z
                .object({
                  data: z
                    .string()
                    .meta({ examples: ["'user_email' is missing"] })
                    .exactOptional(),
                })
                .meta({ description: '', examples: [{ data: "'user_email' is missing" }] }),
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
              z
                .object({
                  data: z
                    .string()
                    .meta({
                      examples: ['Not authorized, authorization header missing or malformed'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'This can appear because the authorization header is missing or malformed, or becuse the auth email and key pair is not authorized.',
                  examples: [{ data: 'Not authorized, authorization header missing or malformed' }],
                }),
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
              z
                .object({
                  data: z
                    .string()
                    .meta({ examples: ["The syntax of the user's email is invalid."] })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "The 403 response can have many detailed response messages related to the user's email address validation",
                  examples: [{ data: "The syntax of the user's email is invalid." }],
                }),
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
    z.object({
      user_email: z
        .string()
        .meta({
          description:
            "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        }),
      user_name: z.string().exactOptional(),
      rating: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      ),
    }),
  ),
  validator(
    'json',
    z
      .object({
        rating: z.int().meta({ examples: [5] }),
        user_email: z.string().meta({ examples: ['johnsmith@usercompanyxyz.com'] }),
        user_name: z
          .string()
          .meta({ examples: ['John'] })
          .exactOptional(),
      })
      .meta({
        description:
          'The user_email must use a professional domain, free domains are not supported. ',
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
