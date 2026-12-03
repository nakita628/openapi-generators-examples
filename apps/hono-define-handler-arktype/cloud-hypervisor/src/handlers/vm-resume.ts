import { Hono } from 'hono'
import { putVmResumeHandler } from '../routes'

export const vmResumeHandler = new Hono().put(
  '/vm.resume',
  putVmResumeHandler(async (c) => { throw new Error('Not implemented') }),
)
