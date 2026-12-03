import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsViewerApiV1ConfigKey: t.procedure
    .input(
      type({
        key: 'string',
        value: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('boolean')
          .describe(
            'Its new value: a number for a setting with a range, true or false for a toggle',
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            key: 'string',
            value: type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).or('boolean'),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
