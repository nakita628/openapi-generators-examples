import { Hono } from 'hono'
import {
  getV2SandboxesHandler,
  postV2SandboxesHandler,
  getV2SandboxesSandboxIDLogsHandler,
  postV2SandboxesSandboxIDConnectHandler,
  getV2TemplatesHandler,
  postV2TemplatesTemplateIDBuildsBuildIDHandler,
  getV2TemplatesTemplateIDHandler,
  patchV2TemplatesTemplateIDHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/sandboxes',
    getV2SandboxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sandboxes',
    postV2SandboxesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sandboxes/:sandboxID/logs',
    getV2SandboxesSandboxIDLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sandboxes/:sandboxID/connect',
    postV2SandboxesSandboxIDConnectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/templates',
    getV2TemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/templates/:templateID/builds/:buildID',
    postV2TemplatesTemplateIDBuildsBuildIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/templates/:templateID',
    getV2TemplatesTemplateIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/templates/:templateID',
    patchV2TemplatesTemplateIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
