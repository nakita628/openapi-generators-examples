import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConfigurationOptionSettingSchema, OptionSpecificationSchema } from '../components'

export const actionUpdateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationTemplate',
    tbValidator(
      'query',
      Type.Object({
        ApplicationName: Type.String({ minLength: 1, maxLength: 100 }),
        TemplateName: Type.String({ minLength: 1, maxLength: 100 }),
        Description: Type.Optional(Type.String({ maxLength: 200 })),
        OptionSettings: Type.Optional(Type.Array(ConfigurationOptionSettingSchema)),
        OptionsToRemove: Type.Optional(Type.Array(OptionSpecificationSchema)),
        Action: Type.Literal('UpdateConfigurationTemplate'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateConfigurationTemplate',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('UpdateConfigurationTemplate'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
