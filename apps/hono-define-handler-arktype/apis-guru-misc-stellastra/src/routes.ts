import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BasicAuthSecurityScheme = {
  description:
    'Basic auth header, a base64 encoding of the auth_email and key, with a simple colon separating. \n\n1. base64(auth_email + ":" + key)\n2. base64("johnsmith@yourcompany.com:77rOjc2Y2UyYTliMDFjMTY2ODMyNTIyYjAyNDE4YjRi)\n3. ImpvaG5zbWl0aEB5b3VyY29tcGFueS5jb206NzdyT2pjMlkyVXlZVGxpTURGak1UWTJPRE15TlRJeVlqQXlOREU0WWpSaQ==\n\nThis may already be handled by your HTTPS request library, for example, the Python "requests" library allows for , auth=(admin_email, key), while Axios for Node JS allows auth to be specified as {auth:{username: your_auth_email, password: key}}. ',
  scheme: 'basic',
  type: 'http',
  'x-last-modified': 1669824185668,
}

export const postPostReviewHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  json: {
    '~standard': type({
      rating: 'number.integer',
      user_email: 'string',
      'user_name?': 'string',
    }).describe('The user_email must use a professional domain, free domains are not supported. ')[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'data?': 'string' }).describe('')['~standard'] },
})
