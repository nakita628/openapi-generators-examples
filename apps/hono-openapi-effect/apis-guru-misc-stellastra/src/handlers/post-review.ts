import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const postReviewHandler = new Hono().post(
  '/post-review',
  describeRoute({
    externalDocs: { url: 'https://stellastra.com/docs/api' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Review posted successfully'] }),
                  ),
                }).annotate({
                  description: '',
                  jsonSchemaExamples: [{ data: 'Review posted successfully' }],
                }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ["'user_email' is missing"] }),
                  ),
                }).annotate({
                  description: '',
                  jsonSchemaExamples: [{ data: "'user_email' is missing" }],
                }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Not authorized, authorization header missing or malformed',
                      ],
                    }),
                  ),
                }).annotate({
                  description:
                    'This can appear because the authorization header is missing or malformed, or becuse the auth email and key pair is not authorized.',
                  jsonSchemaExamples: [
                    { data: 'Not authorized, authorization header missing or malformed' },
                  ],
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ["The syntax of the user's email is invalid."],
                    }),
                  ),
                }).annotate({
                  description:
                    "The 403 response can have many detailed response messages related to the user's email address validation",
                  jsonSchemaExamples: [{ data: "The syntax of the user's email is invalid." }],
                }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        user_email: Schema.String.annotate({
          description:
            "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        }),
        user_name: Schema.optionalKey(Schema.String),
        rating: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5]))),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        rating: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
        user_email: Schema.String.annotate({
          jsonSchemaExamples: ['johnsmith@usercompanyxyz.com'],
        }),
        user_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
      }).annotate({
        description:
          'The user_email must use a professional domain, free domains are not supported. ',
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
