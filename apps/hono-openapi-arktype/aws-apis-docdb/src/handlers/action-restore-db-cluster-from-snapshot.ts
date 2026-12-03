import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagSchema,
  DBSnapshotNotFoundFaultSchema,
  DBClusterSnapshotNotFoundFaultSchema,
  InvalidDBClusterSnapshotStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  StringSchema,
  DBClusterAlreadyExistsFaultSchema,
  InsufficientStorageClusterCapacityFaultSchema,
  DBClusterQuotaExceededFaultSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidSubnetSchema,
  RestoreDBClusterFromSnapshotResultSchema,
  InsufficientDBClusterCapacityFaultSchema,
  InvalidDBSnapshotStateFaultSchema,
  InvalidRestoreFaultSchema,
} from '../components'

export const actionRestoreDbClusterFromSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreDBClusterFromSnapshot',
    describeRoute({
      operationId: 'GET_RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RestoreDBClusterFromSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
        '485': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
        '486': {
          description: 'InsufficientDBClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBClusterCapacityFaultSchema) } },
        },
        '487': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientStorageClusterCapacityFaultSchema) },
          },
        },
        '488': {
          description: 'InvalidDBSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSnapshotStateFaultSchema) } },
        },
        '489': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterSnapshotStateFaultSchema) } },
        },
        '490': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '491': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '492': {
          description: 'InvalidRestoreFault',
          content: { 'text/xml': { schema: resolver(InvalidRestoreFaultSchema) } },
        },
        '493': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '494': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '495': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'AvailabilityZones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        DBClusterIdentifier: 'string',
        SnapshotIdentifier: 'string',
        Engine: 'string',
        'EngineVersion?': 'string',
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBSubnetGroupName?': 'string',
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'KmsKeyId?': 'string',
        'EnableCloudwatchLogsExports?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DBClusterParameterGroupName?': 'string',
        Action: "'RestoreDBClusterFromSnapshot'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RestoreDBClusterFromSnapshot',
    describeRoute({
      operationId: 'POST_RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RestoreDBClusterFromSnapshotResultSchema) } },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'DBClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterQuotaExceededFaultSchema) } },
        },
        '482': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '484': {
          description: 'DBSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSnapshotNotFoundFaultSchema) } },
        },
        '485': {
          description: 'DBClusterSnapshotNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterSnapshotNotFoundFaultSchema) } },
        },
        '486': {
          description: 'InsufficientDBClusterCapacityFault',
          content: { 'text/xml': { schema: resolver(InsufficientDBClusterCapacityFaultSchema) } },
        },
        '487': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientStorageClusterCapacityFaultSchema) },
          },
        },
        '488': {
          description: 'InvalidDBSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSnapshotStateFaultSchema) } },
        },
        '489': {
          description: 'InvalidDBClusterSnapshotStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterSnapshotStateFaultSchema) } },
        },
        '490': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '491': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '492': {
          description: 'InvalidRestoreFault',
          content: { 'text/xml': { schema: resolver(InvalidRestoreFaultSchema) } },
        },
        '493': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '494': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '495': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'RestoreDBClusterFromSnapshot'", Version: "'2014-10-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
