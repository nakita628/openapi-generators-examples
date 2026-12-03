import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MetadataSchema,
  TransactionalTemplateSchema,
  TransactionalTemplateVersionOutputSchema,
  TransactionalTemplatesTemplateLeanSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      type({
        'generations?': "'legacy' | 'dynamic' | 'legacy,dynamic'",
        page_size: 'number >= 1 & number <= 200',
        'page_token?': 'string',
      }),
    )
    .output(
      type({
        '_metadata?': MetadataSchema,
        'result?': type(TransactionalTemplatesTemplateLeanSchema).array().describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(
      type({
        'generation?': type("'legacy' | 'dynamic'").describe(
          'Defines whether the template supports dynamic replacement.',
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name for the new transactional template.'),
      }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(TransactionalTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name for the new transactional template.'),
      }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name of the transactional template.'),
      }),
    )
    .output(TransactionalTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersions: t.procedure
    .input(
      type({
        template_id: 'string.uuid',
        'active?': type('0 | 1').describe(
          'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
        ),
        'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
        'generate_plain_content?': type('boolean').describe(
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        ),
        'html_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the transactional template version.'),
        'plain_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe(
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          ),
        subject: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Subject of the new transactional template version.'),
        'test_data?': type('string').describe(
          'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
        ),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(type({ template_id: 'string.uuid', version_id: 'string.uuid' }))
    .output(TransactionalTemplateVersionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(type({ template_id: 'string.uuid', version_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateIdVersionsVersionId: t.procedure
    .input(
      type({
        template_id: 'string.uuid',
        version_id: 'string.uuid',
        'active?': type('0 | 1').describe(
          'Set the version as the active version associated with the template (0 is inactive, 1 is active). Only one version of a template can be active. The first version created for a template will automatically be set to Active.',
        ),
        'editor?': type("'code' | 'design'").describe('The editor used in the UI.'),
        'generate_plain_content?': type('boolean').describe(
          'If true, plain_content is always generated from html_content. If false, plain_content is not altered.',
        ),
        'html_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe('The HTML content of the version. Maximum of 1048576 bytes allowed.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the transactional template version.'),
        'plain_content?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'),
          )
          .describe(
            'Text/plain content of the transactional template version. Maximum of 1048576 bytes allowed.',
          ),
        subject: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Subject of the new transactional template version.'),
        'test_data?': type('string').describe(
          'For dynamic templates only, the mock json data that will be used for template preview and test sends.',
        ),
      }),
    )
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTemplateIdVersionsVersionIdActivate: t.procedure
    .input(type({ template_id: 'string.uuid', version_id: 'string.uuid' }))
    .output(TransactionalTemplateVersionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
