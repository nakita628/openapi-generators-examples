import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConfigurationOptionSettingSchema, OptionSpecificationSchema } from '../components'

export const actionUpdateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationTemplate',
    sValidator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100),
        TemplateName: z.string().min(1).max(100),
        Description: z.string().max(200).exactOptional(),
        OptionSettings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConfigurationOptionSettingSchema),
          )
          .exactOptional(),
        OptionsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OptionSpecificationSchema),
          )
          .exactOptional(),
        Action: z.literal('UpdateConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateConfigurationTemplate',
    sValidator(
      'query',
      z.object({
        Action: z.literal('UpdateConfigurationTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
