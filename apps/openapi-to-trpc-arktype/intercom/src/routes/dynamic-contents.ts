import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DynamicContentCreateRequestSchema,
  DynamicContentListSchema,
  DynamicContentSchema,
  DynamicContentVariationRequestSchema,
} from '../components'

const t = initTRPC.create()

export const dynamicContentsRouter = t.router({
  getDynamicContents: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer <= 50' }))
    .output(DynamicContentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicContents: t.procedure
    .input(DynamicContentCreateRequestSchema)
    .output(DynamicContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDynamicContentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DynamicContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDynamicContentsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
          ),
        'default_locale?': type('string').describe(
          "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
        ),
        'variations?': type(type(DynamicContentVariationRequestSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            "The full set of variations. Existing variations that aren't included are deleted.",
          ),
      }),
    )
    .output(DynamicContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDynamicContentsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
