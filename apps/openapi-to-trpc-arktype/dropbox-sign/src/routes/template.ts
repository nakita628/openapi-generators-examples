import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FileResponseDataUriSchema,
  FileResponseSchema,
  TemplateCreateEmbeddedDraftRequestSchema,
  TemplateCreateEmbeddedDraftResponseSchema,
  TemplateCreateRequestSchema,
  TemplateCreateResponseSchema,
  TemplateGetResponseSchema,
  TemplateListResponseSchema,
  TemplateUpdateFilesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const templateRouter = t.router({
  postTemplateAddUserTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        'account_id?': type('string').describe(
          'The id of the Account to give access to the Template.\n**NOTE:** The account id prevails if email address is also provided.',
        ),
        'email_address?': type('string.email').describe(
          'The email address of the Account to give access to the Template.\n**NOTE:** The account id prevails if it is also provided.',
        ),
        'skip_notification?': type('boolean').describe(
          'If set to `true`, the user does not receive an email notification when a template has been shared with them. Defaults to `false`.',
        ),
      }),
    )
    .output(TemplateGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateCreate: t.procedure
    .input(TemplateCreateRequestSchema)
    .output(TemplateCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateCreateEmbeddedDraft: t.procedure
    .input(TemplateCreateEmbeddedDraftRequestSchema)
    .output(TemplateCreateEmbeddedDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateDeleteTemplateId: t.procedure.input(type({ template_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplateFilesTemplateId: t.procedure
    .input(type({ template_id: 'string', 'file_type?': "'pdf' | 'zip'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesAsDataUriTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(FileResponseDataUriSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateFilesAsFileUrlTemplateId: t.procedure
    .input(type({ template_id: 'string', 'force_download?': 'number.integer' }))
    .output(FileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(TemplateGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplateList: t.procedure
    .input(
      type({
        'account_id?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
        'query?': 'string',
      }),
    )
    .output(TemplateListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateRemoveUserTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        'account_id?': type('string').describe(
          'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
        ),
        'email_address?': type('string.email').describe(
          'The id or email address of the Account to remove access to the Template. The account id prevails if both are provided.',
        ),
      }),
    )
    .output(TemplateGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplateUpdateFilesTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        'client_id?': type('string').describe(
          "Client id of the app you're using to update this template.",
        ),
        'files?': type('File[]').describe(
          'Use `files[]` to indicate the uploaded file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
        'file_urls?': type('string[]').describe(
          'Use `file_urls[]` to have Dropbox Sign download the file(s) to use for the template.\n\nThis endpoint requires either **files** or **file_urls[]**, but not both.',
        ),
        'message?': type('string')
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe('The new default template email message.'),
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The new default template email subject.'),
        'test_mode?': type('boolean').describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      }),
    )
    .output(TemplateUpdateFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
