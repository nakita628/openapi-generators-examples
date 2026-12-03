import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetProfileObjectTypeTemplateResponseSchema,
  ListProfileObjectTypeTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateId: t.procedure
    .input(
      type({
        TemplateId: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GetProfileObjectTypeTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      type({
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListProfileObjectTypeTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
