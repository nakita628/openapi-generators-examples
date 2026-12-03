import { Elysia } from 'elysia'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .get('/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getAllSettingsResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'List all settings',
      description: 'Get the current value of all the settings',
      operationId: 'getAllSettings',
    },
  })
  .get('/settings/allowed_networks/:nodeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getAllowedNetworksParams,
    response: { 200: SettingsModel.getAllowedNetworksResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Get allowed networks for a policy server',
      description: 'Get the list of allowed networks for a policy server',
      operationId: 'getAllowedNetworks',
    },
  })
  .post('/settings/allowed_networks/:nodeId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.setAllowedNetworksParams,
    body: SettingsModel.setAllowedNetworksBody,
    response: { 200: SettingsModel.setAllowedNetworksResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Set allowed networks for a policy server',
      description: 'Set the list of allowed networks for a policy server',
      operationId: 'setAllowedNetworks',
    },
  })
  .post('/settings/allowed_networks/:nodeId/diff', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.modifyAllowedNetworksParams,
    body: SettingsModel.modifyAllowedNetworksBody,
    response: { 200: SettingsModel.modifyAllowedNetworksResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Modify allowed networks for a policy server',
      description: 'Add or delete allowed networks for a policy server',
      operationId: 'modifyAllowedNetworks',
    },
  })
  .get('/settings/:settingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.getSettingParams,
    response: { 200: SettingsModel.getSettingResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Get the value of a setting',
      description: 'Get the current value of a specific setting',
      operationId: 'getSetting',
    },
  })
  .post('/settings/:settingId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SettingsModel.modifySettingParams,
    body: SettingsModel.modifySettingBody,
    response: { 200: SettingsModel.modifySettingResponse200 },
    detail: {
      tags: ['Settings'],
      summary: 'Set the value of a setting',
      description: 'Set the current value of a specific setting',
      operationId: 'modifySetting',
    },
  })
