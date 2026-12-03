import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        DatasetName: Type.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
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
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        DatasetName: Type.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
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
        'x-amz-client-context': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DeviceId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 256,
            description: 'The unique ID generated for this device by Cognito.',
          }),
        ),
        RecordPatches: Type.Optional(
          Type.Array(RecordPatchSchema, { description: 'A list of patch operations.' }),
        ),
        SyncSessionToken: Type.String({
          description:
            'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        DatasetName: Type.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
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
  .get(
    '/identitypools/:IdentityPoolId',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
    '/identitypools/:IdentityPoolId/getBulkPublishDetails',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
  .get(
    '/identitypools/:IdentityPoolId/events',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
    '/identitypools/:IdentityPoolId/events',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
    tbValidator(
      'json',
      Type.Object({
        Events: Type.Record(Type.String(), LambdaFunctionArnSchema, {
          maxProperties: 1,
          description: 'The events to configure',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/configuration',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
    '/identitypools/:IdentityPoolId/configuration',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
    tbValidator(
      'json',
      Type.Object({
        PushSync: Type.Optional(
          Type.Object(
            {
              ApplicationArns: Type.Optional(
                Type.Intersect([
                  ApplicationArnListSchema,
                  Type.Any({
                    description:
                      'List of SNS platform application ARNs that could be used by clients.',
                  }),
                ]),
              ),
              RoleArn: Type.Optional(
                Type.Intersect([
                  AssumeRoleArnSchema,
                  Type.Any({
                    description:
                      'A role configured to allow Cognito to call SNS on behalf of the developer.',
                  }),
                ]),
              ),
            },
            { description: 'Configuration options to be applied to the identity pool.' },
          ),
        ),
        CognitoStreams: Type.Optional(
          Type.Object(
            {
              StreamName: Type.Optional(
                Type.Intersect([
                  StreamNameSchema,
                  Type.Any({
                    description:
                      'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
                  }),
                ]),
              ),
              RoleArn: Type.Optional(
                Type.Intersect([
                  AssumeRoleArnSchema,
                  Type.Any({
                    description:
                      'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
                  }),
                ]),
              ),
              StreamingStatus: Type.Optional(
                Type.Intersect([
                  StreamingStatusSchema,
                  Type.Any({
                    description:
                      'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
                  }),
                ]),
              ),
            },
            { description: 'Configuration options for configure Cognito streams.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
  .get(
    '/identitypools',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
  .get(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/records',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        DatasetName: Type.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        lastSyncCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        syncSessionToken: Type.Optional(Type.String()),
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
    '/identitypools/:IdentityPoolId/identity/:IdentityId/device',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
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
    tbValidator(
      'json',
      Type.Object({
        Platform: Type.Union(
          [
            Type.Literal('APNS'),
            Type.Literal('APNS_SANDBOX'),
            Type.Literal('GCM'),
            Type.Literal('ADM'),
          ],
          { description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).' },
        ),
        Token: Type.String({ description: 'The push token.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        DatasetName: Type.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
        DeviceId: Type.String({ minLength: 1, maxLength: 256 }),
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
  .delete(
    '/identitypools/:IdentityPoolId/identities/:IdentityId/datasets/:DatasetName/subscriptions/:DeviceId',
    tbValidator(
      'param',
      Type.Object({
        IdentityPoolId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        IdentityId: Type.String({ pattern: '[\\w-]+:[0-9a-f-]+', minLength: 1, maxLength: 55 }),
        DatasetName: Type.String({ pattern: '[a-zA-Z0-9_.:-]+', minLength: 1, maxLength: 128 }),
        DeviceId: Type.String({ minLength: 1, maxLength: 256 }),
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
