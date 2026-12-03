import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BasicAuthSecurityScheme = {
  description:
    'Basic auth header, a base64 encoding of the auth_email and key, with a simple colon separating. \n\n1. base64(auth_email + ":" + key)\n2. base64("johnsmith@yourcompany.com:77rOjc2Y2UyYTliMDFjMTY2ODMyNTIyYjAyNDE4YjRi)\n3. ImpvaG5zbWl0aEB5b3VyY29tcGFueS5jb206NzdyT2pjMlkyVXlZVGxpTURGak1UWTJPRE15TlRJeVlqQXlOREU0WWpSaQ==\n\nThis may already be handled by your HTTPS request library, for example, the Python "requests" library allows for , auth=(admin_email, key), while Axios for Node JS allows auth to be specified as {auth:{username: your_auth_email, password: key}}. ',
  scheme: 'basic',
  type: 'http',
  'x-last-modified': 1669824185668,
}

export const postPostReviewHandler = defineHandler({
  query: v.object({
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
  json: v.pipe(
    v.object({
      rating: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
      user_email: v.pipe(v.string(), v.metadata({ examples: ['johnsmith@usercompanyxyz.com'] })),
      user_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John'] }))),
    }),
    v.description(
      'The user_email must use a professional domain, free domains are not supported. ',
    ),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        data: v.pipe(v.string(), v.metadata({ examples: ['Review posted successfully'] })),
      }),
    ),
    v.description(''),
    v.metadata({ examples: [{ data: 'Review posted successfully' }] }),
  ),
})
