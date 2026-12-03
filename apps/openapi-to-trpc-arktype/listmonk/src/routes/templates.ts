import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NewTemplateSchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(type({ no_body: 'boolean' }))
    .output(type({ 'data?': type(TemplateSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(NewTemplateSchema)
    .output(type({ 'data?': TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(type({ id: 'number.integer', 'no_body?': 'boolean' }))
    .output(type({ 'data?': TemplateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string').describe('Name of the template'),
        'type?': type("'campaign' | 'campaign_visual' | 'tx'").describe('Type of the template'),
        'subject?': type('string').describe('Subject line for the template (only for tx)'),
        'body_source?': type('string').describe(
          'JSON source for the email-builder template (only for campaign_visual)',
        ),
        'body?': type('string').describe('HTML body of the template'),
      }),
    )
    .output(type({ 'data?': TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesPreview: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesIdPreview: t.procedure.input(type({ id: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTemplatesIdDefault: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
