import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  DBInstanceNotFoundFaultSchema,
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  InvalidDBInstanceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  CreateDBClusterResultSchema,
  StringSchema,
  DBClusterAlreadyExistsFaultSchema,
  InsufficientStorageClusterCapacityFaultSchema,
  DBClusterQuotaExceededFaultSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidDBSubnetGroupStateFaultSchema,
  InvalidSubnetSchema,
  DBClusterParameterGroupNotFoundFaultSchema,
  DBSubnetGroupDoesNotCoverEnoughAZsSchema,
  GlobalClusterNotFoundFaultSchema,
  InvalidGlobalClusterStateFaultSchema,
} from '../components'

export const actionCreateDbClusterHandler = new Hono()
  .get(
    '/#Action=CreateDBCluster',
    describeRoute({
      operationId: 'GET_CreateDBCluster',
      description: 'Creates a new Amazon DocumentDB cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBClusterResultSchema) } },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientStorageClusterCapacityFaultSchema) },
          },
        },
        '482': {
          description: 'DBClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '487': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '488': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '490': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNotFoundFaultSchema) } },
        },
        '491': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '492': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '493': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '494': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '495': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
        '496': {
          description: 'InvalidGlobalClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidGlobalClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AvailabilityZones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBClusterIdentifier: z.string(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MasterUsername: z.string().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255)
          .exactOptional(),
        Action: z.literal('CreateDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
    validator(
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
    '/#Action=CreateDBCluster',
    describeRoute({
      operationId: 'POST_CreateDBCluster',
      description: 'Creates a new Amazon DocumentDB cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateDBClusterResultSchema) } },
        },
        '480': {
          description: 'DBClusterAlreadyExistsFault',
          content: { 'text/xml': { schema: resolver(DBClusterAlreadyExistsFaultSchema) } },
        },
        '481': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientStorageClusterCapacityFaultSchema) },
          },
        },
        '482': {
          description: 'DBClusterQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(DBClusterQuotaExceededFaultSchema) } },
        },
        '483': {
          description: 'StorageQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(StorageQuotaExceededFaultSchema) } },
        },
        '484': {
          description: 'DBSubnetGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupNotFoundFaultSchema) } },
        },
        '485': {
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '487': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '488': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '489': {
          description: 'InvalidDBInstanceStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBInstanceStateFaultSchema) } },
        },
        '490': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNotFoundFaultSchema) } },
        },
        '491': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '492': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '493': {
          description: 'DBInstanceNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBInstanceNotFoundFaultSchema) } },
        },
        '494': {
          description: 'DBSubnetGroupDoesNotCoverEnoughAZs',
          content: { 'text/xml': { schema: resolver(DBSubnetGroupDoesNotCoverEnoughAZsSchema) } },
        },
        '495': {
          description: 'GlobalClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(GlobalClusterNotFoundFaultSchema) } },
        },
        '496': {
          description: 'InvalidGlobalClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidGlobalClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateDBCluster'), Version: z.literal('2014-10-31') }),
    ),
    validator(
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
