import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const postReviewHandler = new Hono().post(
  '/post-review',
  describeRoute({
    externalDocs: { url: 'https://stellastra.com/docs/api' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    data: Type.Optional(Type.String({ examples: ['Review posted successfully'] })),
                  },
                  { description: '', examples: [{ data: 'Review posted successfully' }] },
                ),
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
              toStandardSchemaV1(
                Type.Object(
                  { data: Type.Optional(Type.String({ examples: ["'user_email' is missing"] })) },
                  { description: '', examples: [{ data: "'user_email' is missing" }] },
                ),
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    data: Type.Optional(
                      Type.String({
                        examples: ['Not authorized, authorization header missing or malformed'],
                      }),
                    ),
                  },
                  {
                    description:
                      'This can appear because the authorization header is missing or malformed, or becuse the auth email and key pair is not authorized.',
                    examples: [
                      { data: 'Not authorized, authorization header missing or malformed' },
                    ],
                  },
                ),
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    data: Type.Optional(
                      Type.String({ examples: ["The syntax of the user's email is invalid."] }),
                    ),
                  },
                  {
                    description:
                      "The 403 response can have many detailed response messages related to the user's email address validation",
                    examples: [{ data: "The syntax of the user's email is invalid." }],
                  },
                ),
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
    toStandardSchemaV1(
      Type.Object({
        user_email: Type.String({
          description:
            "User's email must exist and must not use a professional domain (I.E., not from a free service).",
        }),
        user_name: Type.Optional(Type.String()),
        rating: Type.Union([
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
        ]),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          rating: Type.Integer({ examples: [5] }),
          user_email: Type.String({ examples: ['johnsmith@usercompanyxyz.com'] }),
          user_name: Type.Optional(Type.String({ examples: ['John'] })),
        },
        {
          description:
            'The user_email must use a professional domain, free domains are not supported. ',
        },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
