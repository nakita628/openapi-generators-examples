import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import {
  GeneralAPISettingsResponse,
  GeneralAttachmentSettingsResponse,
  GeneralRepoSettingsResponse,
  GeneralUISettingsResponse,
} from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/api',
    describeRoute({
      operationId: 'getGeneralAPISettings',
      responses: { '200': GeneralAPISettingsResponse },
      summary: "Get instance's global settings for api",
      tags: ['settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/attachment',
    describeRoute({
      operationId: 'getGeneralAttachmentSettings',
      responses: { '200': GeneralAttachmentSettingsResponse },
      summary: "Get instance's global settings for Attachment",
      tags: ['settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/repository',
    describeRoute({
      operationId: 'getGeneralRepositorySettings',
      responses: { '200': GeneralRepoSettingsResponse },
      summary: "Get instance's global settings for repositories",
      tags: ['settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/ui',
    describeRoute({
      operationId: 'getGeneralUISettings',
      responses: { '200': GeneralUISettingsResponse },
      summary: "Get instance's global settings for ui",
      tags: ['settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
