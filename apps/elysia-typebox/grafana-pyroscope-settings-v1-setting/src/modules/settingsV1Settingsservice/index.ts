import { Elysia } from 'elysia'
import {
  ConnectErrorSchema,
  ConnectErrorDetailsAnySchema,
  SettingsV1DeleteSettingsRequestSchema,
  SettingsV1DeleteSettingsResponseSchema,
  SettingsV1GetSettingsRequestSchema,
  SettingsV1GetSettingsResponseSchema,
  SettingsV1SetSettingsRequestSchema,
  SettingsV1SetSettingsResponseSchema,
  SettingsV1SettingSchema,
} from '../../components/schemas'
import { SettingsV1SettingsserviceModel } from './model'

export const settingsV1Settingsservice = new Elysia()
  .model({
    ConnectError: ConnectErrorSchema,
    ConnectErrorDetailsAny: ConnectErrorDetailsAnySchema,
    SettingsV1DeleteSettingsRequest: SettingsV1DeleteSettingsRequestSchema,
    SettingsV1DeleteSettingsResponse: SettingsV1DeleteSettingsResponseSchema,
    SettingsV1GetSettingsRequest: SettingsV1GetSettingsRequestSchema,
    SettingsV1GetSettingsResponse: SettingsV1GetSettingsResponseSchema,
    SettingsV1SetSettingsRequest: SettingsV1SetSettingsRequestSchema,
    SettingsV1SetSettingsResponse: SettingsV1SetSettingsResponseSchema,
    SettingsV1Setting: SettingsV1SettingSchema,
  })
  .post('/settings.v1.SettingsService/Delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsV1SettingsserviceModel.settingsV1SettingsServiceDeleteHeaders,
    body: 'SettingsV1DeleteSettingsRequest',
    response: { 200: 'SettingsV1DeleteSettingsResponse', default: 'ConnectError' },
    detail: {
      tags: ['settings.v1.SettingsService'],
      summary: 'Delete',
      operationId: 'settings.v1.SettingsService.Delete',
    },
  })
  .post('/settings.v1.SettingsService/Get', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsV1SettingsserviceModel.settingsV1SettingsServiceGetHeaders,
    body: 'SettingsV1GetSettingsRequest',
    response: { 200: 'SettingsV1GetSettingsResponse', default: 'ConnectError' },
    detail: {
      tags: ['settings.v1.SettingsService'],
      summary: 'Get',
      operationId: 'settings.v1.SettingsService.Get',
    },
  })
  .post('/settings.v1.SettingsService/Set', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsV1SettingsserviceModel.settingsV1SettingsServiceSetHeaders,
    body: 'SettingsV1SetSettingsRequest',
    response: { 200: 'SettingsV1SetSettingsResponse', default: 'ConnectError' },
    detail: {
      tags: ['settings.v1.SettingsService'],
      summary: 'Set',
      operationId: 'settings.v1.SettingsService.Set',
    },
  })
