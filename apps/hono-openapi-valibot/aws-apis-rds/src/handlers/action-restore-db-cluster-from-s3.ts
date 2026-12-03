import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DBClusterNotFoundFaultSchema,
  InvalidDBClusterStateFaultSchema,
  TagSchema,
  KMSKeyNotAccessibleFaultSchema,
  DBClusterParameterGroupNotFoundFaultSchema,
  DBClusterQuotaExceededFaultSchema,
  StringSchema,
  DBClusterAlreadyExistsFaultSchema,
  InsufficientStorageClusterCapacityFaultSchema,
  StorageQuotaExceededFaultSchema,
  DBSubnetGroupNotFoundFaultSchema,
  InvalidVPCNetworkStateFaultSchema,
  InvalidDBSubnetGroupStateFaultSchema,
  InvalidSubnetSchema,
  DomainNotFoundFaultSchema,
  StorageTypeNotSupportedFaultSchema,
  RestoreDBClusterFromS3ResultSchema,
  InvalidS3BucketFaultSchema,
} from '../components'

export const actionRestoreDbClusterFromS3Handler = new Hono()
  .get(
    '/#Action=RestoreDBClusterFromS3',
    describeRoute({
      operationId: 'GET_RestoreDBClusterFromS3',
      description:
        '<p>Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.ExtMySQL.html#AuroraMySQL.Migrating.ExtMySQL.S3"> Migrating Data from MySQL by Using an Amazon S3 Bucket</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromS3</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters. The source DB engine must be MySQL.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RestoreDBClusterFromS3ResultSchema) } },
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
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '487': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '488': {
          description: 'InvalidS3BucketFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketFaultSchema) } },
        },
        '489': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNotFoundFaultSchema) } },
        },
        '490': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '491': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '492': {
          description: 'DomainNotFoundFault',
          content: { 'text/xml': { schema: resolver(DomainNotFoundFaultSchema) } },
        },
        '493': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientStorageClusterCapacityFaultSchema) },
          },
        },
        '494': {
          description: 'StorageTypeNotSupportedFault',
          content: { 'text/xml': { schema: resolver(StorageTypeNotSupportedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AvailabilityZones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        BackupRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        CharacterSetName: v.optional(v.string()),
        DatabaseName: v.optional(v.string()),
        DBClusterIdentifier: v.string(),
        DBClusterParameterGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        DBSubnetGroupName: v.optional(v.string()),
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MasterUsername: v.string(),
        MasterUserPassword: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.intersect([TagSchema, v.any()])),
            ),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        StorageEncrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        SourceEngine: v.string(),
        SourceEngineVersion: v.string(),
        S3BucketName: v.string(),
        S3Prefix: v.optional(v.string()),
        S3IngestionRoleArn: v.string(),
        BacktrackWindow: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        EnableCloudwatchLogsExports: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        CopyTagsToSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Domain: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        ServerlessV2ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            ),
          ),
        ),
        NetworkType: v.optional(v.string()),
        ManageMasterUserPassword: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MasterUserSecretKmsKeyId: v.optional(v.string()),
        StorageType: v.optional(v.string()),
        Action: v.literal('RestoreDBClusterFromS3'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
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
    '/#Action=RestoreDBClusterFromS3',
    describeRoute({
      operationId: 'POST_RestoreDBClusterFromS3',
      description:
        '<p>Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.ExtMySQL.html#AuroraMySQL.Migrating.ExtMySQL.S3"> Migrating Data from MySQL by Using an Amazon S3 Bucket</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromS3</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters. The source DB engine must be MySQL.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RestoreDBClusterFromS3ResultSchema) } },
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
          description: 'InvalidVPCNetworkStateFault',
          content: { 'text/xml': { schema: resolver(InvalidVPCNetworkStateFaultSchema) } },
        },
        '485': {
          description: 'InvalidDBClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBClusterStateFaultSchema) } },
        },
        '486': {
          description: 'InvalidDBSubnetGroupStateFault',
          content: { 'text/xml': { schema: resolver(InvalidDBSubnetGroupStateFaultSchema) } },
        },
        '487': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(InvalidSubnetSchema) } },
        },
        '488': {
          description: 'InvalidS3BucketFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketFaultSchema) } },
        },
        '489': {
          description: 'DBClusterParameterGroupNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterParameterGroupNotFoundFaultSchema) } },
        },
        '490': {
          description: 'KMSKeyNotAccessibleFault',
          content: { 'text/xml': { schema: resolver(KMSKeyNotAccessibleFaultSchema) } },
        },
        '491': {
          description: 'DBClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(DBClusterNotFoundFaultSchema) } },
        },
        '492': {
          description: 'DomainNotFoundFault',
          content: { 'text/xml': { schema: resolver(DomainNotFoundFaultSchema) } },
        },
        '493': {
          description: 'InsufficientStorageClusterCapacityFault',
          content: {
            'text/xml': { schema: resolver(InsufficientStorageClusterCapacityFaultSchema) },
          },
        },
        '494': {
          description: 'StorageTypeNotSupportedFault',
          content: { 'text/xml': { schema: resolver(StorageTypeNotSupportedFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('RestoreDBClusterFromS3'), Version: v.literal('2014-10-31') }),
    ),
    validator(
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
