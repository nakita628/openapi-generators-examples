import { t, type UnwrapSchema } from 'elysia'
import {
  AppInstanceStreamingConfigurationSchema,
  ChannelRetentionSettingsSchema,
  TagSchema,
} from '../../components/schemas'

export const AppInstancesModel = {
  ListAppInstancesQuery: t.Object({
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    'next-token': t.Optional(t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAppInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAppInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAppInstanceBody: t.Object({
    Name: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the <code>AppInstance</code>.',
    }),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description:
          'The metadata of the <code>AppInstance</code>. Limited to a 1KB string in UTF-8.',
      }),
    ),
    ClientRequestToken: t.String({
      pattern: '[-_a-zA-Z0-9]*',
      minLength: 2,
      maxLength: 64,
      description: 'The <code>ClientRequestToken</code> of the <code>AppInstance</code>.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Tags assigned to the <code>AppInstance</code>.',
      }),
    ),
  }),
  ListAppInstanceAdminsParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  ListAppInstanceAdminsQuery: t.Object({
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    'next-token': t.Optional(t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAppInstanceAdminsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAppInstanceAdminParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  CreateAppInstanceAdminHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAppInstanceAdminBody: t.Object({
    AppInstanceAdminArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
      description: 'The ARN of the administrator of the current <code>AppInstance</code>.',
    }),
  }),
  DescribeAppInstanceParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DescribeAppInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAppInstanceParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  UpdateAppInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAppInstanceBody: t.Object({
    Name: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
      minLength: 1,
      maxLength: 256,
      description: 'The name that you want to change.',
    }),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description: 'The metadata that you want to change.',
      }),
    ),
  }),
  DeleteAppInstanceParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteAppInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAppInstanceAdminParams: t.Object({
    appInstanceAdminArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DescribeAppInstanceAdminHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAppInstanceAdminParams: t.Object({
    appInstanceAdminArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteAppInstanceAdminHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAppInstanceStreamingConfigurationsParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  GetAppInstanceStreamingConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAppInstanceStreamingConfigurationsParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  PutAppInstanceStreamingConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAppInstanceStreamingConfigurationsBody: t.Object({
    AppInstanceStreamingConfigurations: t.Array(AppInstanceStreamingConfigurationSchema, {
      minItems: 1,
      maxItems: 2,
      description: 'The streaming configurations set for an <code>AppInstance</code>.',
    }),
  }),
  DeleteAppInstanceStreamingConfigurationsParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteAppInstanceStreamingConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAppInstanceRetentionSettingsParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  GetAppInstanceRetentionSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAppInstanceRetentionSettingsParams: t.Object({
    appInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  PutAppInstanceRetentionSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAppInstanceRetentionSettingsBody: t.Object({
    AppInstanceRetentionSettings: t.Object(
      {
        ChannelRetentionSettings: t.Optional(
          t.Intersect([ChannelRetentionSettingsSchema, t.Unknown()]),
        ),
      },
      {
        description: 'The details of the data-retention settings for an <code>AppInstance</code>.',
      },
    ),
  }),
} as const

export type AppInstancesModel = {
  [k in keyof typeof AppInstancesModel]: UnwrapSchema<(typeof AppInstancesModel)[k]>
}
