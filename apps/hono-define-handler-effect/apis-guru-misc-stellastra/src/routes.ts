import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BasicAuthSecurityScheme = {
  description:
    'Basic auth header, a base64 encoding of the auth_email and key, with a simple colon separating. \n\n1. base64(auth_email + ":" + key)\n2. base64("johnsmith@yourcompany.com:77rOjc2Y2UyYTliMDFjMTY2ODMyNTIyYjAyNDE4YjRi)\n3. ImpvaG5zbWl0aEB5b3VyY29tcGFueS5jb206NzdyT2pjMlkyVXlZVGxpTURGak1UWTJPRE15TlRJeVlqQXlOREU0WWpSaQ==\n\nThis may already be handled by your HTTPS request library, for example, the Python "requests" library allows for , auth=(admin_email, key), while Axios for Node JS allows auth to be specified as {auth:{username: your_auth_email, password: key}}. ',
  scheme: 'basic',
  type: 'http',
  'x-last-modified': 1669824185668,
}

export const postPostReviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rating: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [5] }),
      user_email: Schema.String.annotate({ jsonSchemaExamples: ['johnsmith@usercompanyxyz.com'] }),
      user_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['John'] })),
    }).annotate({
      description:
        'The user_email must use a professional domain, free domains are not supported. ',
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Review posted successfully'] }),
      ),
    }).annotate({ description: '', jsonSchemaExamples: [{ data: 'Review posted successfully' }] }),
  ),
})
