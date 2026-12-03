import { Hono } from 'hono'
import {
  postEmbeddedEditUrlTemplateIdHandler,
  getEmbeddedSignUrlSignatureIdHandler,
} from '../routes'

export const embeddedHandler = new Hono()
  .post(
    '/embedded/edit_url/:template_id',
    postEmbeddedEditUrlTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/embedded/sign_url/:signature_id',
    getEmbeddedSignUrlSignatureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
