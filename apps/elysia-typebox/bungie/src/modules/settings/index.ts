import { Elysia } from 'elysia'
import {
  CommonModelsCoreSettingSchema,
  CommonModelsCoreSettingsConfigurationSchema,
  CommonModelsCoreSystemSchema,
  CommonModelsDestiny2CoreSettingsSchema,
  UserEMailSettingLocalizationSchema,
  UserEMailSettingSubscriptionLocalizationSchema,
  UserEmailOptInDefinitionSchema,
  UserEmailSettingsSchema,
  UserEmailSubscriptionDefinitionSchema,
  UserEmailViewDefinitionSchema,
  UserEmailViewDefinitionSettingSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    CommonModelsCoreSetting: CommonModelsCoreSettingSchema,
    CommonModelsCoreSettingsConfiguration: CommonModelsCoreSettingsConfigurationSchema,
    CommonModelsCoreSystem: CommonModelsCoreSystemSchema,
    CommonModelsDestiny2CoreSettings: CommonModelsDestiny2CoreSettingsSchema,
    UserEMailSettingLocalization: UserEMailSettingLocalizationSchema,
    UserEMailSettingSubscriptionLocalization: UserEMailSettingSubscriptionLocalizationSchema,
    UserEmailOptInDefinition: UserEmailOptInDefinitionSchema,
    UserEmailSettings: UserEmailSettingsSchema,
    UserEmailSubscriptionDefinition: UserEmailSubscriptionDefinitionSchema,
    UserEmailViewDefinition: UserEmailViewDefinitionSchema,
    UserEmailViewDefinitionSetting: UserEmailViewDefinitionSettingSchema,
  })
  .get('/Settings', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.GetCommonSettingsResponse200 },
    detail: {
      tags: [''],
      description: 'Get the common settings used by the Bungie.Net environment.',
      operationId: '.GetCommonSettings',
    },
  })
