import { Elysia } from 'elysia'
import {
  AnnouncementSchema,
  DaytonaConfigurationSchema,
  OidcConfigSchema,
  PosthogConfigSchema,
  RateLimitConfigSchema,
  RateLimitEntrySchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    Announcement: AnnouncementSchema,
    DaytonaConfiguration: DaytonaConfigurationSchema,
    OidcConfig: OidcConfigSchema,
    PosthogConfig: PosthogConfigSchema,
    RateLimitConfig: RateLimitConfigSchema,
    RateLimitEntry: RateLimitEntrySchema,
  })
  .get('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DaytonaConfiguration' },
    detail: { tags: ['config'], summary: 'Get config', operationId: 'ConfigController_getConfig' },
  })
