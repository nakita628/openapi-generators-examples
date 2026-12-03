import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  LambdaFunctionArnSchema,
  ApplicationArnListSchema,
  AssumeRoleArnSchema,
  StreamNameSchema,
  StreamingStatusSchema,
  RecordPatchSchema,
} from '../components'

export const identitypoolsHandler = new Hono()
  .post(
    '/identitypools/:IdentityPoolId/bulkpublish',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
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
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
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
        'x-amz-client-context': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DeviceId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The unique ID generated for this device by Cognito.' })
          .exactOptional(),
        RecordPatches: z
          .array(RecordPatchSchema)
          .meta({ description: 'A list of patch operations.' })
          .exactOptional(),
        SyncSessionToken: z
          .string()
          .meta({
            description:
              'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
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
  .get(
    '/identitypools/:IdentityPoolId',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
    '/identitypools/:IdentityPoolId/getBulkPublishDetails',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
  .get(
    '/identitypools/:IdentityPoolId/events',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
    '/identitypools/:IdentityPoolId/events',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
    sValidator(
      'json',
      z.object({
        Events: z
          .record(z.string(), LambdaFunctionArnSchema)
          .meta({ description: 'The events to configure' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/configuration',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
    '/identitypools/:IdentityPoolId/configuration',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
    sValidator(
      'json',
      z.object({
        PushSync: z
          .object({
            ApplicationArns: z
              .intersection(
                ApplicationArnListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'List of SNS platform application ARNs that could be used by clients.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                AssumeRoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A role configured to allow Cognito to call SNS on behalf of the developer.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration options to be applied to the identity pool.' })
          .exactOptional(),
        CognitoStreams: z
          .object({
            StreamName: z
              .intersection(
                StreamNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                AssumeRoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
                  }),
              )
              .exactOptional(),
            StreamingStatus: z
              .intersection(
                StreamingStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration options for configure Cognito streams.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
  .get(
    '/identitypools',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/records',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
      }),
    ),
    sValidator(
      'query',
      z.object({
        lastSyncCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        syncSessionToken: z.string().exactOptional(),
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
    '/identitypools/:IdentityPoolId/identity/:IdentityId/device',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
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
    sValidator(
      'json',
      z.object({
        Platform: z
          .enum(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM'])
          .meta({ description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).' }),
        Token: z.string().meta({ description: 'The push token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
        DeviceId: z.string().min(1).max(256),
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
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    sValidator(
      'param',
      z.object({
        IdentityPoolId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        IdentityId: z
          .string()
          .regex(/[\w-]+:[0-9a-f-]+/)
          .min(1)
          .max(55),
        DatasetName: z
          .string()
          .regex(/[a-zA-Z0-9_.:-]+/)
          .min(1)
          .max(128),
        DeviceId: z.string().min(1).max(256),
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
