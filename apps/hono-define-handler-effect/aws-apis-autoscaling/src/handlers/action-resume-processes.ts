import { Hono } from 'hono'
import { getActionResumeProcessesHandler, postActionResumeProcessesHandler } from '../routes'

export const actionResumeProcessesHandler = new Hono()
  .get(
    '/#Action=ResumeProcesses',
    getActionResumeProcessesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ResumeProcesses',
    postActionResumeProcessesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
