import { Hono } from 'hono'
import {
  postPamChatHandler,
  getPamProfilesClientClientIdHandler,
  getPamProjectsProjectIdCompletionReportHandler,
} from '../routes'

export const pamHandler = new Hono()
  .post(
    '/pam/chat',
    postPamChatHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pam/profiles/client/:clientId',
    getPamProfilesClientClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pam/projects/:projectId/completion-report',
    getPamProjectsProjectIdCompletionReportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
