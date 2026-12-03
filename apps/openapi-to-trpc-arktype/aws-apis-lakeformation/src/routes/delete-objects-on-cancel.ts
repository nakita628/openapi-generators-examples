import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteObjectsOnCancelResponseSchema, VirtualObjectSchema } from '../components'

const t = initTRPC.create()

export const DeleteObjectsOnCancelRouter = t.router({
  postDeleteObjectsOnCancel: t.procedure
    .input(
      type({
        'CatalogId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
          ),
        DatabaseName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The database that contains the governed table.'),
        TableName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the governed table.'),
        TransactionId: type('string')
          .and(/[\p{L}\p{N}\p{P}]*/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the transaction that the writes occur in.'),
        Objects: type(type(VirtualObjectSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
          ),
      }),
    )
    .output(DeleteObjectsOnCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
