import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  IPListEntrySchema,
  IPListModeSchema,
  IPListTypeSchema,
} from '../components'

const t = initTRPC.create()

export const iplistsRouter = t.router({
  getIplistsType: t.procedure
    .input(
      type({
        type: IPListTypeSchema,
        'filter?': 'string',
        'from?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(IPListEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIplistsType: t.procedure
    .input(
      type({
        type: IPListTypeSchema,
        'ipornet?': type('string').describe(
          'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
        ),
        'description?': type('string').describe('optional description'),
        'mode?': IPListModeSchema,
        'protocols?': type('number.integer').describe(
          'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
        ),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('creation time as unix timestamp in milliseconds'),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in millisecond'),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIplistsTypeIpornet: t.procedure
    .input(type({ type: IPListTypeSchema, ipornet: 'string' }))
    .output(IPListEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIplistsTypeIpornet: t.procedure
    .input(
      type({
        type: IPListTypeSchema,
        ipornet: 'string',
        'description?': type('string').describe('optional description'),
        'mode?': IPListModeSchema,
        'protocols?': type('number.integer').describe(
          'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
        ),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('creation time as unix timestamp in milliseconds'),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in millisecond'),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIplistsTypeIpornet: t.procedure
    .input(type({ type: IPListTypeSchema, ipornet: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
