import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BasicAuthSecurityScheme = {
  description:
    'Basic auth header, a base64 encoding of the auth_email and key, with a simple colon separating. \n\n1. base64(auth_email + ":" + key)\n2. base64("johnsmith@yourcompany.com:77rOjc2Y2UyYTliMDFjMTY2ODMyNTIyYjAyNDE4YjRi)\n3. ImpvaG5zbWl0aEB5b3VyY29tcGFueS5jb206NzdyT2pjMlkyVXlZVGxpTURGak1UWTJPRE15TlRJeVlqQXlOREU0WWpSaQ==\n\nThis may already be handled by your HTTPS request library, for example, the Python "requests" library allows for , auth=(admin_email, key), while Axios for Node JS allows auth to be specified as {auth:{username: your_auth_email, password: key}}. ',
  scheme: 'basic',
  type: 'http',
  'x-last-modified': 1669824185668,
}

export const postPostReviewHandler = defineHandler({
  query: z.object({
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
  json: z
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
  response: z
    .object({
      data: z
        .string()
        .meta({ examples: ['Review posted successfully'] })
        .exactOptional(),
    })
    .meta({ description: '', examples: [{ data: 'Review posted successfully' }] }),
})
