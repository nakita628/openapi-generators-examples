import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const accountSupportedPlatformsJsonRouter = t.router({
  getAccountSupportedPlatformsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Struct({
              supported_platforms: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    cart_id: Schema.optionalKey(Schema.String),
                    cart_method: Schema.optionalKey(Schema.String),
                    cart_name: Schema.optionalKey(Schema.String),
                    cart_versions: Schema.optionalKey(Schema.String),
                    params: Schema.optionalKey(
                      Schema.Struct({
                        additional: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              description: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                        required: Schema.optionalKey(
                          Schema.Array(
                            Schema.Array(
                              Schema.Struct({
                                description: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          return_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
