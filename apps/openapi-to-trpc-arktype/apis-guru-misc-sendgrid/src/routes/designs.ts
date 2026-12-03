import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DesignInputSchema,
  DesignOutputSchema,
  DesignOutputSummarySchema,
  MetadataSchema,
} from '../components'

const t = initTRPC.create()

export const designsRouter = t.router({
  getDesigns: t.procedure
    .input(
      type({ 'page_size?': 'number.integer >= 0', 'page_token?': 'string', 'summary?': 'boolean' }),
    )
    .output(
      type({ '_metadata?': MetadataSchema, 'result?': type(DesignOutputSummarySchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesigns: t.procedure
    .input(DesignInputSchema)
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsPreBuilts: t.procedure
    .input(
      type({ 'page_size?': 'number.integer >= 0', 'page_token?': 'string', 'summary?': 'boolean' }),
    )
    .output(
      type({ '_metadata?': MetadataSchema, 'result?': type(DesignOutputSummarySchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsPreBuiltsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DesignOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsPreBuiltsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
        'name?': type('string').describe('The name of the new design.'),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DesignOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
        'name?': type('string').describe('The name of the new design.'),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDesignsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'categories?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The list of categories applied to the design'),
        'generate_plain_content?': type('boolean').describe(
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        ),
        'html_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('The HTML content of the Design.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the Design.'),
        'plain_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('Plain text content of the Design.'),
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('Subject of the Design.'),
      }),
    )
    .output(DesignOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
