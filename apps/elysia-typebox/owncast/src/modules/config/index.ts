import { Elysia } from 'elysia'
import {
  AuthenticationConfigSchema,
  AutoplayModeSchema,
  BrowserConfigSchema,
  ErrorSchema,
  ExternalActionSchema,
  FederationConfigSchema,
  NotificationConfigSchema,
  SocialHandleSchema,
  WebConfigSchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    AuthenticationConfig: AuthenticationConfigSchema,
    AutoplayMode: AutoplayModeSchema,
    BrowserConfig: BrowserConfigSchema,
    Error: ErrorSchema,
    ExternalAction: ExternalActionSchema,
    FederationConfig: FederationConfigSchema,
    NotificationConfig: NotificationConfigSchema,
    SocialHandle: SocialHandleSchema,
    WebConfig: WebConfigSchema,
  })
  .get('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'WebConfig', 500: 'Error' },
    detail: { tags: ['Internal'], summary: 'Get the web config', operationId: 'GetWebConfig' },
  })
