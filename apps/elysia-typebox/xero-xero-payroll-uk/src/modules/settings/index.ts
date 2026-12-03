import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountsSchema,
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
  SettingsSchema,
  TrackingCategoriesSchema,
  TrackingCategorySchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    Account: AccountSchema,
    Accounts: AccountsSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
    Settings: SettingsSchema,
    TrackingCategories: TrackingCategoriesSchema,
    TrackingCategory: TrackingCategorySchema,
  })
  .get('/Settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.getSettingsHeaders,
    response: { 200: 'Settings' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves payroll settings',
      operationId: 'getSettings',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .get('/Settings/trackingCategories', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.getTrackingCategoriesHeaders,
    response: { 200: 'TrackingCategories' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves tracking categories',
      operationId: 'getTrackingCategories',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
