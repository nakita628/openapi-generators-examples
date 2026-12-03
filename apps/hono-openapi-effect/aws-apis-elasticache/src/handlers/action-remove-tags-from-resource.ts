import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TagListMessageSchema,
  CacheClusterNotFoundFaultSchema,
  CacheParameterGroupNotFoundFaultSchema,
  CacheSecurityGroupNotFoundFaultSchema,
  CacheSubnetGroupNotFoundFaultSchema,
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  ReservedCacheNodeNotFoundFaultSchema,
  SnapshotNotFoundFaultSchema,
  UserNotFoundFaultSchema,
  UserGroupNotFoundFaultSchema,
  InvalidARNFaultSchema,
  StringSchema,
  TagNotFoundFaultSchema,
} from '../components'

export const actionRemoveTagsFromResourceHandler = new Hono()
  .get(
    '/#Action=RemoveTagsFromResource',
    describeRoute({
      operationId: 'GET_RemoveTagsFromResource',
      description:
        'Removes the tags identified by the <code>TagKeys</code> list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TagListMessageSchema)) },
          },
        },
        '480': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheClusterNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ReservedCacheNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedCacheNodeNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'SnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '489': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UserGroupNotFoundFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidARNFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidARNFaultSchema)) },
          },
        },
        '491': {
          description: 'TagNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TagNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceName: Schema.String,
          TagKeys: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(StringSchema)),
          ),
          Action: Schema.Literal('RemoveTagsFromResource'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RemoveTagsFromResource',
    describeRoute({
      operationId: 'POST_RemoveTagsFromResource',
      description:
        'Removes the tags identified by the <code>TagKeys</code> list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TagListMessageSchema)) },
          },
        },
        '480': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheClusterNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CacheParameterGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheParameterGroupNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'CacheSecurityGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSecurityGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'ReservedCacheNodeNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReservedCacheNodeNotFoundFaultSchema)),
            },
          },
        },
        '487': {
          description: 'SnapshotNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotNotFoundFaultSchema)),
            },
          },
        },
        '488': {
          description: 'UserNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UserNotFoundFaultSchema)) },
          },
        },
        '489': {
          description: 'UserGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UserGroupNotFoundFaultSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidARNFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidARNFaultSchema)) },
          },
        },
        '491': {
          description: 'TagNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(TagNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveTagsFromResource'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
