import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SubEditorOptionsSchema,
  UnclaimedDraftCreateEmbeddedRequestSchema,
  UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  UnclaimedDraftCreateRequestSchema,
  UnclaimedDraftCreateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const unclaimedDraftRouter = t.router({
  postUnclaimedDraftCreate: t.procedure
    .input(UnclaimedDraftCreateRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftCreateEmbedded: t.procedure
    .input(UnclaimedDraftCreateEmbeddedRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftCreateEmbeddedWithTemplate: t.procedure
    .input(UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema)
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnclaimedDraftEditAndResendSignatureRequestId: t.procedure
    .input(
      type({
        signature_request_id: 'string',
        client_id: type('string').describe(
          'Client id of the app used to create the draft. Used to apply the branding and callback url defined for the app.',
        ),
        'editor_options?': SubEditorOptionsSchema,
        'is_for_embedded_signing?': type('boolean').describe(
          'The request created from this draft will also be signable in embedded mode if set to `true`.',
        ),
        'requester_email_address?': type('string.email').describe(
          "The email address of the user that should be designated as the requester of this draft. If not set, original requester's email address will be used.",
        ),
        'requesting_redirect_url?': type('string').describe(
          'The URL you want signers redirected to after they successfully request a signature.',
        ),
        'show_progress_stepper?': type('boolean').describe(
          'When only one step remains in the signature request process and this parameter is set to `false` then the progress stepper will be hidden.',
        ),
        'signing_redirect_url?': type('string').describe(
          'The URL you want signers redirected to after they successfully sign.',
        ),
        'test_mode?': type('boolean').describe(
          'Whether this is a test, the signature request created from this draft will not be legally binding if set to `true`. Defaults to `false`.',
        ),
      }),
    )
    .output(UnclaimedDraftCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
