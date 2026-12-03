import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmbeddedEditUrlResponseSchema,
  EmbeddedSignUrlResponseSchema,
  SubEditorOptionsSchema,
  SubMergeFieldSchema,
} from '../components'

const t = initTRPC.create()

export const embeddedRouter = t.router({
  postEmbeddedEditUrlTemplateId: t.procedure
    .input(
      type({
        template_id: 'string',
        'allow_edit_ccs?': type('boolean').describe(
          'This allows the requester to enable/disable to add or change CC roles when editing the template.',
        ),
        'cc_roles?': type('string[]').describe(
          'The CC roles that must be assigned when using the template to send a signature request. To remove all CC roles, pass in a single role with no name. For use in a POST request.',
        ),
        'editor_options?': SubEditorOptionsSchema,
        'force_signer_roles?': type('boolean').describe(
          'Provide users the ability to review/edit the template signer roles.',
        ),
        'force_subject_message?': type('boolean').describe(
          'Provide users the ability to review/edit the template subject and message.',
        ),
        'merge_fields?': type(SubMergeFieldSchema)
          .array()
          .describe(
            'Add additional merge fields to the template, which can be used used to pre-fill data by passing values into signature requests made with that template.\n\nRemove all merge fields on the template by passing an empty array `[]`.',
          ),
        'preview_only?': type('boolean').describe(
          "This allows the requester to enable the preview experience (i.e. does not allow the requester's end user to add any additional fields via the editor).\n\n**NOTE:** This parameter overwrites `show_preview=true` (if set).",
        ),
        'show_preview?': type('boolean').describe(
          'This allows the requester to enable the editor/preview experience.',
        ),
        'show_progress_stepper?': type('boolean').describe(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
        'test_mode?': type('boolean').describe(
          'Whether this is a test, locked templates will only be available for editing if this is set to `true`. Defaults to `false`.',
        ),
      }),
    )
    .output(EmbeddedEditUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmbeddedSignUrlSignatureId: t.procedure
    .input(type({ signature_id: 'string' }))
    .output(EmbeddedSignUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
