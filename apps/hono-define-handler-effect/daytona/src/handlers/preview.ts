import { Hono } from 'hono'
import {
  getPreviewSandboxIdPublicHandler,
  getPreviewSandboxIdValidateAuthTokenHandler,
  getPreviewSandboxIdAccessHandler,
  getPreviewSignedPreviewTokenPortSandboxIdHandler,
} from '../routes'

export const previewHandler = new Hono()
  .get(
    '/preview/:sandboxId/public',
    getPreviewSandboxIdPublicHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preview/:sandboxId/validate/:authToken',
    getPreviewSandboxIdValidateAuthTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preview/:sandboxId/access',
    getPreviewSandboxIdAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/preview/:signedPreviewToken/:port/sandbox-id',
    getPreviewSignedPreviewTokenPortSandboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
