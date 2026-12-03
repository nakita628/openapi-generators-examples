import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountTypeSchema,
  SettingsSchema,
  SettingsObjectSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    Account: AccountSchema,
    AccountType: AccountTypeSchema,
    Settings: SettingsSchema,
    SettingsObject: SettingsObjectSchema,
  })
  .get('/Settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.getSettingsHeaders,
    response: { 200: 'SettingsObject' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves payroll settings',
      operationId: 'getSettings',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
