import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateLFTagResponseSchema, LFTagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateLFTagRouter = t.router({
  postCreateLFTag: t.procedure
    .input(
      type({
        'CatalogId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        TagKey: type('string')
          .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The key-name for the LF-tag.'),
        TagValues: type(type(LFTagValueSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('A list of possible values an attribute can take.'),
      }),
    )
    .output(CreateLFTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
