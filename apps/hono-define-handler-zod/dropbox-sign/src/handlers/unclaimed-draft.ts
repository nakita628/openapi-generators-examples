import { Hono } from 'hono'
import {
  postUnclaimedDraftCreateHandler,
  postUnclaimedDraftCreateEmbeddedHandler,
  postUnclaimedDraftCreateEmbeddedWithTemplateHandler,
  postUnclaimedDraftEditAndResendSignatureRequestIdHandler,
} from '../routes'

export const unclaimedDraftHandler = new Hono()
  .post(
    '/unclaimed_draft/create',
    postUnclaimedDraftCreateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unclaimed_draft/create_embedded',
    postUnclaimedDraftCreateEmbeddedHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unclaimed_draft/create_embedded_with_template',
    postUnclaimedDraftCreateEmbeddedWithTemplateHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unclaimed_draft/edit_and_resend/:signature_request_id',
    postUnclaimedDraftEditAndResendSignatureRequestIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
