import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
          'x-amz-client-context': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DeviceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('The unique ID generated for this device by Cognito.'),
          ),
        ),
        RecordPatches: v.optional(
          v.pipe(v.array(RecordPatchSchema), v.description('A list of patch operations.')),
        ),
        SyncSessionToken: v.pipe(
          v.string(),
          v.description(
            'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
  .get(
    '/identitypools/:IdentityPoolId',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
    '/identitypools/:IdentityPoolId/getBulkPublishDetails',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
  .get(
    '/identitypools/:IdentityPoolId/events',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
    '/identitypools/:IdentityPoolId/events',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
    sValidator(
      'json',
      v.object({
        Events: v.pipe(
          v.record(v.string(), LambdaFunctionArnSchema),
          v.description('The events to configure'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/configuration',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
    '/identitypools/:IdentityPoolId/configuration',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
    sValidator(
      'json',
      v.partial(
        v.object({
          PushSync: v.pipe(
            v.partial(
              v.object({
                ApplicationArns: v.intersect([
                  ApplicationArnListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of SNS platform application ARNs that could be used by clients.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  AssumeRoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A role configured to allow Cognito to call SNS on behalf of the developer.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration options to be applied to the identity pool.'),
          ),
          CognitoStreams: v.pipe(
            v.partial(
              v.object({
                StreamName: v.intersect([
                  StreamNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  AssumeRoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
                    ),
                  ),
                ]),
                StreamingStatus: v.intersect([
                  StreamingStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration options for configure Cognito streams.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
  .get(
    '/identitypools',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/records',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          lastSyncCount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          syncSessionToken: v.string(),
        }),
      ),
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
    '/identitypools/:IdentityPoolId/identity/:IdentityId/device',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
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
    sValidator(
      'json',
      v.object({
        Platform: v.pipe(
          v.picklist(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM']),
          v.description('The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).'),
        ),
        Token: v.pipe(v.string(), v.description('The push token.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        DeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    sValidator(
      'param',
      v.object({
        IdentityPoolId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        IdentityId: v.pipe(
          v.string(),
          v.regex(/[\w-]+:[0-9a-f-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(55),
        ),
        DatasetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        DeviceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
