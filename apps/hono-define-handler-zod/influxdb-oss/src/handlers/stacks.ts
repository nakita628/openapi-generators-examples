import { Hono } from 'hono'
import {
  getStacksHandler,
  postStacksHandler,
  getStacksStackIdHandler,
  deleteStacksStackIdHandler,
  patchStacksStackIdHandler,
  postStacksStackIdUninstallHandler,
} from '../routes'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    getStacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks',
    postStacksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stacks/:stack_id',
    getStacksStackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stacks/:stack_id',
    deleteStacksStackIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stacks/:stack_id',
    patchStacksStackIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stacks/:stack_id/uninstall',
    postStacksStackIdUninstallHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
