import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AvailabilityRequestsSchema } from '../components'

const t = initTRPC.create()

export const waybackRouter = t.router({
  getWaybackV1Available: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          closest: Schema.Literals(['either', 'before', 'after']).pipe(
            Schema.withDecodingDefault(Effect.succeed('either')),
          ),
          status_code: Schema.optionalKey(
            Schema.Literals([
              200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400,
              401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
              418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
            ]),
          ),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaybackV1Available: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          timestamp: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          timeout: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          closest: Schema.Literals(['either', 'before', 'after']).pipe(
            Schema.withDecodingDefault(Effect.succeed('either')),
          ),
          status_code: Schema.optionalKey(
            Schema.Literals([
              200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400,
              401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
              418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
            ]),
          ),
          tag: Schema.optionalKey(Schema.String),
          body: AvailabilityRequestsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
