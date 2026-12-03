import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateTemplateRequestSchema,
  CreateTemplateResponseSuccessSchema,
  DuplicateTemplateResponseSuccessSchema,
  ListTemplatesResponseSuccessSchema,
  PublishTemplateResponseSuccessSchema,
  RemoveTemplateResponseSuccessSchema,
  TemplateSchema,
  TemplateVariableInputSchema,
  UpdateTemplateResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListTemplatesResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(CreateTemplateRequestSchema)
    .output(CreateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(TemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(RemoveTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('The name of the template.'),
        'alias?': type('string').describe('The alias of the template.'),
        'from?': type('string').describe(
          'Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>".',
        ),
        'subject?': type('string').describe('Email subject.'),
        'reply_to?': type('string[]').describe('Reply-to email addresses.'),
        'html?': type('string').describe('The HTML version of the template.'),
        'text?': type('string').describe('The plain text version of the template.'),
        'variables?': type(TemplateVariableInputSchema).array(),
      }),
    )
    .output(UpdateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdPublish: t.procedure
    .input(type({ id: 'string' }))
    .output(PublishTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdDuplicate: t.procedure
    .input(type({ id: 'string' }))
    .output(DuplicateTemplateResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
