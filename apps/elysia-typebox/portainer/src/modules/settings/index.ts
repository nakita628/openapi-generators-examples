import { Elysia, t } from 'elysia'
import {
  Oauth2AuthStyleSchema,
  PortainerAuthenticationMethodSchema,
  PortainerEdgeSchema,
  PortainerGlobalDeploymentOptionsSchema,
  PortainerInternalAuthSettingsSchema,
  PortainerLDAPGroupSearchSettingsSchema,
  PortainerLDAPSearchSettingsSchema,
  PortainerLDAPSettingsSchema,
  PortainerOAuthSettingsSchema,
  PortainerPairSchema,
  PortainerSettingsSchema,
  PortainerTLSConfigurationSchema,
  SettingsPublicSettingsResponseSchema,
  SettingsSettingsUpdatePayloadSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    Oauth2AuthStyle: Oauth2AuthStyleSchema,
    PortainerAuthenticationMethod: PortainerAuthenticationMethodSchema,
    PortainerEdge: PortainerEdgeSchema,
    PortainerGlobalDeploymentOptions: PortainerGlobalDeploymentOptionsSchema,
    PortainerInternalAuthSettings: PortainerInternalAuthSettingsSchema,
    PortainerLDAPGroupSearchSettings: PortainerLDAPGroupSearchSettingsSchema,
    PortainerLDAPSearchSettings: PortainerLDAPSearchSettingsSchema,
    PortainerLDAPSettings: PortainerLDAPSettingsSchema,
    PortainerOAuthSettings: PortainerOAuthSettingsSchema,
    PortainerPair: PortainerPairSchema,
    PortainerSettings: PortainerSettingsSchema,
    PortainerTLSConfiguration: PortainerTLSConfigurationSchema,
    SettingsPublicSettingsResponse: SettingsPublicSettingsResponseSchema,
    SettingsSettingsUpdatePayload: SettingsSettingsUpdatePayloadSchema,
  })
  .get('/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PortainerSettings', 500: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Retrieve Portainer settings',
      description: 'Retrieve Portainer settings.\n**Access policy**: administrator',
      operationId: 'SettingsInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SettingsSettingsUpdatePayload',
    response: { 200: 'PortainerSettings', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Update Portainer settings',
      description: 'Update Portainer settings.\n**Access policy**: administrator',
      operationId: 'SettingsUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/settings/public', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SettingsPublicSettingsResponse', 500: t.Void() },
    detail: {
      tags: ['settings'],
      summary: 'Retrieve Portainer public settings',
      description:
        'Retrieve public settings. Returns a small set of settings that are not reserved to administrators only.\n**Access policy**: public',
      operationId: 'SettingsPublic',
    },
  })
