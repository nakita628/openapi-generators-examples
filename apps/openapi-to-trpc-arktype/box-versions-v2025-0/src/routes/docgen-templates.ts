import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocGenTagsSchema,
  DocGenTemplateBaseSchema,
  DocGenTemplateCreateRequestSchema,
  DocGenTemplateSchema,
  DocGenTemplatesSchema,
} from '../components'

const t = initTRPC.create()

export const docgenTemplatesRouter = t.router({
  getDocgenTemplates: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(DocGenTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocgenTemplates: t.procedure
    .input(DocGenTemplateCreateRequestSchema)
    .output(DocGenTemplateBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocgenTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(DocGenTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocgenTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocgenTemplatesTemplateIdTags: t.procedure
    .input(
      type({
        template_id: 'string',
        'template_version_id?': 'string',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(DocGenTagsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
