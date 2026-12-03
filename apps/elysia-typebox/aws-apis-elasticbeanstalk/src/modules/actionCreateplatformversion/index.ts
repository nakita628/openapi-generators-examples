import { Elysia, t } from 'elysia'
import {
  ConfigurationOptionNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationOptionValueSchema,
  OptionNamespaceSchema,
  ResourceNameSchema,
  S3BucketSchema,
  S3KeySchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
} from '../../components/schemas'
import { ActionCreateplatformversionModel } from './model'

export const actionCreateplatformversion = new Elysia()
  .model({
    ConfigurationOptionName: ConfigurationOptionNameSchema,
    ConfigurationOptionSetting: ConfigurationOptionSettingSchema,
    ConfigurationOptionValue: ConfigurationOptionValueSchema,
    OptionNamespace: OptionNamespaceSchema,
    ResourceName: ResourceNameSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
  })
  .get('/#Action=CreatePlatformVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateplatformversionModel.GET_CreatePlatformVersionQuery,
    headers: ActionCreateplatformversionModel.GET_CreatePlatformVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Create a new version of your custom platform.',
      operationId: 'GET_CreatePlatformVersion',
    },
  })
  .post('/#Action=CreatePlatformVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateplatformversionModel.POST_CreatePlatformVersionQuery,
    headers: ActionCreateplatformversionModel.POST_CreatePlatformVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Create a new version of your custom platform.',
      operationId: 'POST_CreatePlatformVersion',
    },
  })
