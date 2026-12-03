import { Hono } from 'hono'
import {
  getAutomationEmailTemplates202609Handler,
  postAutomationEmailTemplates202609Handler,
  getAutomationEmailTemplates202609FoldersHandler,
  getAutomationEmailTemplates202609TemplateIdHandler,
  patchAutomationEmailTemplates202609TemplateIdHandler,
} from '../routes'

export const automationHandler = new Hono()
  .get(
    '/automation/email-templates/2026-09',
    getAutomationEmailTemplates202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/automation/email-templates/2026-09',
    postAutomationEmailTemplates202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/email-templates/2026-09/folders',
    getAutomationEmailTemplates202609FoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/automation/email-templates/2026-09/:templateId',
    getAutomationEmailTemplates202609TemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/automation/email-templates/2026-09/:templateId',
    patchAutomationEmailTemplates202609TemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
