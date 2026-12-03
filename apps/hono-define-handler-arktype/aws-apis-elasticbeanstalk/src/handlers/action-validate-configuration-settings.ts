import { Hono } from 'hono'
import {
  getActionValidateConfigurationSettingsHandler,
  postActionValidateConfigurationSettingsHandler,
} from '../routes'

export const actionValidateConfigurationSettingsHandler = new Hono()
  .get(
    '/#Action=ValidateConfigurationSettings',
    getActionValidateConfigurationSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ValidateConfigurationSettings',
    postActionValidateConfigurationSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
