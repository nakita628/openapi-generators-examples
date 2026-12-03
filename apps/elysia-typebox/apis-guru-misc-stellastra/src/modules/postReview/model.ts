import { t, type UnwrapSchema } from 'elysia'

export const PostReviewModel = {
  postPostReviewQuery: t.Object({
    user_email: t.String({
      description:
        "User's email must exist and must not use a professional domain (I.E., not from a free service).",
    }),
    user_name: t.Optional(t.String()),
    rating: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4'), t.Literal('5')]),
          t.UnionEnum([1, 2, 3, 4, 5], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 | 4 | 5 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  postPostReviewBody: t.Object(
    {
      rating: t.Integer({ maximum: 9007199254740991, example: 5 }),
      user_email: t.String({ example: 'johnsmith@usercompanyxyz.com' }),
      user_name: t.Optional(t.String({ example: 'John' })),
    },
    {
      description:
        'The user_email must use a professional domain, free domains are not supported. ',
    },
  ),
  postPostReviewResponse200: t.Object(
    { data: t.Optional(t.String({ example: 'Review posted successfully' })) },
    { example: { data: 'Review posted successfully' }, description: '' },
  ),
  postPostReviewResponse400: t.Object(
    { data: t.Optional(t.String({ example: "'user_email' is missing" })) },
    { example: { data: "'user_email' is missing" }, description: '' },
  ),
  postPostReviewResponse401: t.Object(
    {
      data: t.Optional(
        t.String({ example: 'Not authorized, authorization header missing or malformed' }),
      ),
    },
    {
      example: { data: 'Not authorized, authorization header missing or malformed' },
      description:
        'This can appear because the authorization header is missing or malformed, or becuse the auth email and key pair is not authorized.',
    },
  ),
  postPostReviewResponse403: t.Object(
    { data: t.Optional(t.String({ example: "The syntax of the user's email is invalid." })) },
    {
      example: { data: "The syntax of the user's email is invalid." },
      description:
        "The 403 response can have many detailed response messages related to the user's email address validation",
    },
  ),
} as const

export type PostReviewModel = {
  [k in keyof typeof PostReviewModel]: UnwrapSchema<(typeof PostReviewModel)[k]>
}
