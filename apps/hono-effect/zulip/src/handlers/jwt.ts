import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String.annotate({
          description:
            'A JSON Web Token for the target user.\n\nThe token payload must contain a custom `email` claim with the target\nuser\'s email address, e.g., `{"email": "<target user email>"}`.\n',
          jsonSchemaExamples: [
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImhhbWxldEB6dWxpcC5jb20ifQ.EsHxSVt54zPR-ywgPH54TB1FYmrGKsfq7hsQEhp_9w0',
          ],
        }),
        include_profile: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              "Whether to include a `user` object containing the target\nuser's profile details in the response.\n",
            jsonSchemaExamples: [false],
          }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
