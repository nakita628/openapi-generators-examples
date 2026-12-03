import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BucketSchema,
  BucketAccessControlSchema,
  BucketAccessControlsSchema,
  BucketsSchema,
  ChannelSchema,
  ComposeRequestSchema,
  NotificationSchema,
  NotificationsSchema,
  ObjectSchema,
  ObjectAccessControlSchema,
  ObjectAccessControlsSchema,
  ObjectsSchema,
  PolicySchema,
  RewriteResponseSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

export const bHandler = new Hono()
  .get(
    '/b',
    describeRoute({
      description: 'Retrieves a list of buckets for a given project.',
      operationId: 'storage.buckets.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BucketsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          project: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b',
    describeRoute({
      description: 'Creates a new bucket.',
      operationId: 'storage.buckets.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BucketSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          project: Schema.String,
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'private',
              'projectPrivate',
              'publicRead',
              'publicReadWrite',
            ]),
          ),
          predefinedDefaultObjectAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BucketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket',
    describeRoute({
      description: 'Returns metadata for the specified bucket.',
      operationId: 'storage.buckets.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BucketSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket',
    describeRoute({
      description:
        'Updates a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      operationId: 'storage.buckets.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BucketSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'private',
              'projectPrivate',
              'publicRead',
              'publicReadWrite',
            ]),
          ),
          predefinedDefaultObjectAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BucketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket',
    describeRoute({
      description: 'Permanently deletes an empty bucket.',
      operationId: 'storage.buckets.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket',
    describeRoute({
      description:
        'Patches a bucket. Changes to the bucket will be readable immediately after writing, but configuration changes may take time to propagate.',
      operationId: 'storage.buckets.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BucketSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'private',
              'projectPrivate',
              'publicRead',
              'publicReadWrite',
            ]),
          ),
          predefinedDefaultObjectAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BucketSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl',
    describeRoute({
      description: 'Retrieves ACL entries on the specified bucket.',
      operationId: 'storage.bucketAccessControls.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketAccessControlsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/acl',
    describeRoute({
      description: 'Creates a new ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.insert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BucketAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description: 'Returns the ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.bucketAccessControls.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description: 'Updates an ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BucketAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.bucketAccessControls.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/acl/:entity',
    describeRoute({
      description: 'Patches an ACL entry on the specified bucket.',
      operationId: 'storage.bucketAccessControls.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BucketAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['bucketAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BucketAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl',
    describeRoute({
      description: 'Retrieves default object ACL entries on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/defaultObjectAcl',
    describeRoute({
      description: 'Creates a new default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.insert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description:
        'Returns the default object ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description: 'Updates a default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description:
        'Permanently deletes the default object ACL entry for the specified entity on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/defaultObjectAcl/:entity',
    describeRoute({
      description: 'Patches a default object ACL entry on the specified bucket.',
      operationId: 'storage.defaultObjectAccessControls.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['defaultObjectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, entity: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam',
    describeRoute({
      description: 'Returns an IAM policy for the specified bucket.',
      operationId: 'storage.buckets.getIamPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          optionsRequestedPolicyVersion: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/iam',
    describeRoute({
      description: 'Updates an IAM policy for the specified bucket.',
      operationId: 'storage.buckets.setIamPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/iam/testPermissions',
    describeRoute({
      description:
        'Tests a set of permissions on the given bucket to see which, if any, are held by the caller.',
      operationId: 'storage.buckets.testIamPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          permissions: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/lockRetentionPolicy',
    describeRoute({
      description: 'Locks retention policy on a bucket.',
      operationId: 'storage.buckets.lockRetentionPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BucketSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['buckets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs',
    describeRoute({
      description: 'Retrieves a list of notification subscriptions for a given bucket.',
      operationId: 'storage.notifications.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/notificationConfigs',
    describeRoute({
      description: 'Creates a notification subscription for a given bucket.',
      operationId: 'storage.notifications.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotificationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(NotificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/notificationConfigs/:notification',
    describeRoute({
      description: 'View a notification configuration.',
      operationId: 'storage.notifications.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NotificationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, notification: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/notificationConfigs/:notification',
    describeRoute({
      description: 'Permanently deletes a notification subscription.',
      operationId: 'storage.notifications.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['notifications'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, notification: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o',
    describeRoute({
      description: 'Retrieves a list of objects matching the criteria.',
      operationId: 'storage.objects.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectsSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          delimiter: Schema.optionalKey(Schema.String),
          endOffset: Schema.optionalKey(Schema.String),
          includeTrailingDelimiter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          matchGlob: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          startOffset: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          versions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o',
    describeRoute({
      description: 'Stores a new object and metadata.',
      operationId: 'storage.objects.insert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          contentEncoding: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          kmsKeyName: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/watch',
    describeRoute({
      description: 'Watch for changes on all objects in a bucket.',
      operationId: 'storage.objects.watchAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ChannelSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          delimiter: Schema.optionalKey(Schema.String),
          endOffset: Schema.optionalKey(Schema.String),
          includeTrailingDelimiter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          startOffset: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          versions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object',
    describeRoute({
      description: 'Retrieves an object or its metadata.',
      operationId: 'storage.objects.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object',
    describeRoute({
      description: "Updates an object's metadata.",
      operationId: 'storage.objects.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object',
    describeRoute({
      description:
        'Deletes an object and its metadata. Deletions are permanent if versioning is not enabled for the bucket, or if the generation parameter is used.',
      operationId: 'storage.objects.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object',
    describeRoute({
      description: "Patches an object's metadata.",
      operationId: 'storage.objects.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl',
    describeRoute({
      description: 'Retrieves ACL entries on the specified object.',
      operationId: 'storage.objectAccessControls.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlsSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:bucket/o/:object/acl',
    describeRoute({
      description: 'Creates a new ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.insert',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description: 'Returns the ACL entry for the specified entity on the specified object.',
      operationId: 'storage.objectAccessControls.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description: 'Updates an ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description:
        'Permanently deletes the ACL entry for the specified entity on the specified object.',
      operationId: 'storage.objectAccessControls.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/b/:bucket/o/:object/acl/:entity',
    describeRoute({
      description: 'Patches an ACL entry on the specified object.',
      operationId: 'storage.objectAccessControls.patch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
      tags: ['objectAccessControls'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.String, object: Schema.String, entity: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectAccessControlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam',
    describeRoute({
      description: 'Returns an IAM policy for the specified object.',
      operationId: 'storage.objects.getIamPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/b/:bucket/o/:object/iam',
    describeRoute({
      description: 'Updates an IAM policy for the specified object.',
      operationId: 'storage.objects.setIamPolicy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PolicySchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PolicySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/b/:bucket/o/:object/iam/testPermissions',
    describeRoute({
      description:
        'Tests a set of permissions on the given object to see which, if any, are held by the caller.',
      operationId: 'storage.objects.testIamPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String, object: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          permissions: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:destinationBucket/o/:destinationObject/compose',
    describeRoute({
      description: 'Concatenates a list of existing objects into a new object in the same bucket.',
      operationId: 'storage.objects.compose',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ destinationBucket: Schema.String, destinationObject: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          destinationPredefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          kmsKeyName: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ComposeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/copyTo/b/:destinationBucket/o/:destinationObject',
    describeRoute({
      description: 'Copies a source object to a destination object. Optionally overrides metadata.',
      operationId: 'storage.objects.copy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ObjectSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceBucket: Schema.String,
          sourceObject: Schema.String,
          destinationBucket: Schema.String,
          destinationObject: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          destinationKmsKeyName: Schema.optionalKey(Schema.String),
          destinationPredefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          sourceGeneration: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/b/:sourceBucket/o/:sourceObject/rewriteTo/b/:destinationBucket/o/:destinationObject',
    describeRoute({
      description:
        'Rewrites a source object to a destination object. Optionally overrides metadata.',
      operationId: 'storage.objects.rewrite',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RewriteResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
      tags: ['objects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceBucket: Schema.String,
          sourceObject: Schema.String,
          destinationBucket: Schema.String,
          destinationObject: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          destinationKmsKeyName: Schema.optionalKey(Schema.String),
          destinationPredefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          maxBytesRewrittenPerCall: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          rewriteToken: Schema.optionalKey(Schema.String),
          sourceGeneration: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ObjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
