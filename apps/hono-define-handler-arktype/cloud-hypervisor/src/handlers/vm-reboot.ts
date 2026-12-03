import { Hono } from 'hono'
import { putVmRebootHandler } from '../routes'

export const vmRebootHandler = new Hono().put(
  '/vm.reboot',
  putVmRebootHandler(async (c) => { throw new Error('Not implemented') }),
)
