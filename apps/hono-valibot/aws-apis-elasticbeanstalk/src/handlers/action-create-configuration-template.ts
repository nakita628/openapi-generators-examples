import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagSchema,
  ApplicationNameSchema,
  ConfigurationTemplateNameSchema,
  ConfigurationOptionSettingSchema,
} from '../components'

export const actionCreateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationTemplate',
    sValidator(
      'query',
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        SourceConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ApplicationName: v.intersect([
                  ApplicationNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the application associated with the configuration.'),
                  ),
                ]),
                TemplateName: v.intersect([
                  ConfigurationTemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the configuration template.')),
                ]),
              }),
            ),
            v.description('A specification for an environment configuration.'),
          ),
        ),
        EnvironmentId: v.optional(v.string()),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateConfigurationTemplate',
    sValidator(
      'query',
      v.object({
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
