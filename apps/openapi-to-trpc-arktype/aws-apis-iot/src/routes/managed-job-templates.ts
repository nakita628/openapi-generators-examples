import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeManagedJobTemplateResponseSchema,
  ListManagedJobTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const managedJobTemplatesRouter = t.router({
  getManagedJobTemplatesTemplateName: t.procedure
    .input(
      type({
        templateName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'templateVersion?': type('string').and(/^[1-9]+.[0-9]+/),
      }),
    )
    .output(DescribeManagedJobTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedJobTemplates: t.procedure
    .input(
      type({
        'templateName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
        'nextToken?': 'string',
      }),
    )
    .output(ListManagedJobTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
