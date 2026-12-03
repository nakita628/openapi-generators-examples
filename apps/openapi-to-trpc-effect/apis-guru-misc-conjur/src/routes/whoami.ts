import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const whoamiRouter = t.router({
  getWhoami: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The account attribute of the client provided access token.',
              jsonSchemaExamples: ['dev'],
            }),
          ),
          client_ip: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
              jsonSchemaExamples: ['127.0.0.1'],
            }),
          ),
          token_issued_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
              jsonSchemaExamples: ['2017-08-04T22:27:20+00:00'],
            }),
          ),
          user_agent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The incoming request HTTP user agent header.',
              jsonSchemaExamples: [
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
              ],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username attribute of the provided access token.',
              jsonSchemaExamples: ['admin'],
            }),
          ),
        }).annotate({ description: 'Information about the client making a request' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
