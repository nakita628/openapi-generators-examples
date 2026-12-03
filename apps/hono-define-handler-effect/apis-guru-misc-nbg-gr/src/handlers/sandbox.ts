import { Hono } from 'hono'
import {
  putSandboxHandler,
  postSandboxHandler,
  getSandboxSandboxIdHandler,
  deleteSandboxSandboxIdHandler,
} from '../routes'

export const sandboxHandler = new Hono()
  .put(
    '/sandbox',
    putSandboxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sandbox',
    postSandboxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sandbox/:sandboxId',
    getSandboxSandboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sandbox/:sandboxId',
    deleteSandboxSandboxIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
