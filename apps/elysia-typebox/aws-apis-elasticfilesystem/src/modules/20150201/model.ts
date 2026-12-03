import { t, type UnwrapSchema } from 'elysia'
import {
  CreationInfoSchema,
  DestinationToCreateSchema,
  GidSchema,
  LifecyclePolicySchema,
  PathSchema,
  SecondaryGidsSchema,
  SecurityGroupSchema,
  StatusSchema,
  TagSchema,
  TagKeySchema,
  UidSchema,
} from '../../components/schemas'

export const _20150201Model = {
  DescribeAccessPointsQuery: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max results used for pagination.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '.+',
        minLength: 1,
        maxLength: 128,
        description: 'Token used for pagination.',
      }),
    ),
    AccessPointId: t.Optional(
      t.String({
        pattern:
          '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$',
        maxLength: 128,
      }),
    ),
    FileSystemId: t.Optional(
      t.String({
        pattern:
          '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
        maxLength: 128,
      }),
    ),
  }),
  DescribeAccessPointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccessPointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccessPointBody: t.Object({
    ClientToken: t.String({
      pattern: '.+',
      minLength: 1,
      maxLength: 64,
      description:
        'A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'Creates tags associated with the access point. Each tag is a key-value pair, each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
      }),
    ),
    FileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
      description: 'The ID of the EFS file system that the access point provides access to.',
    }),
    PosixUser: t.Optional(
      t.Object(
        {
          Uid: t.Optional(t.Intersect([UidSchema, t.Unknown()])),
          Gid: t.Optional(t.Intersect([GidSchema, t.Unknown()])),
          SecondaryGids: t.Optional(t.Intersect([SecondaryGidsSchema, t.Unknown()])),
        },
        {
          description:
            'The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.',
        },
      ),
    ),
    RootDirectory: t.Optional(
      t.Object(
        {
          Path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
          CreationInfo: t.Optional(t.Intersect([CreationInfoSchema, t.Unknown()])),
        },
        {
          description:
            "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's <code>RootDirectory</code> and it's subdirectories.",
        },
      ),
    ),
  }),
  DescribeFileSystemsQuery: t.Object({
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ pattern: '.+', minLength: 1, maxLength: 128 })),
    CreationToken: t.Optional(t.String({ pattern: '.+', minLength: 1, maxLength: 64 })),
    FileSystemId: t.Optional(
      t.String({
        pattern:
          '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
        maxLength: 128,
      }),
    ),
  }),
  DescribeFileSystemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFileSystemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateFileSystemBody: t.Object({
    CreationToken: t.String({
      pattern: '.+',
      minLength: 1,
      maxLength: 64,
      description:
        'A string of up to 64 ASCII characters. Amazon EFS uses this to ensure idempotent creation.',
    }),
    PerformanceMode: t.Optional(
      t.UnionEnum(['generalPurpose', 'maxIO'], {
        description:
          "<p>The performance mode of the file system. We recommend <code>generalPurpose</code> performance mode for most file systems. File systems using the <code>maxIO</code> performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created.</p> <note> <p>The <code>maxIO</code> mode is not supported on file systems using One Zone storage classes.</p> </note>",
        default: undefined,
      }),
    ),
    Encrypted: t.Optional(
      t.Boolean({
        description:
          "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying an existing Key Management Service key (KMS key). If you don't specify a KMS key, then the default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>, is used to protect the encrypted file system. ",
      }),
    ),
    KmsKeyId: t.Optional(
      t.String({
        pattern:
          '^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key/mrk-[0-9a-f]{32})|(alias/[a-zA-Z0-9/_-]+))))$',
        maxLength: 2048,
        description:
          '<p>The ID of the KMS key that you want to use to protect the encrypted file system. This parameter is required only if you want to use a non-default KMS key. If this parameter is not specified, the default KMS key for Amazon EFS is used. You can specify a KMS key ID using the following formats:</p> <ul> <li> <p>Key ID - A unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - An Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - An ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul> <p>If you use <code>KmsKeyId</code>, you must set the <a>CreateFileSystemRequest$Encrypted</a> parameter to true.</p> <important> <p>EFS accepts only symmetric KMS keys. You cannot use asymmetric KMS keys with Amazon EFS file systems.</p> </important>',
      }),
    ),
    ThroughputMode: t.Optional(
      t.UnionEnum(['bursting', 'provisioned', 'elastic'], {
        description:
          '<p>Specifies the throughput mode for the file system. The mode can be <code>bursting</code>, <code>provisioned</code>, or <code>elastic</code>. If you set <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>. After you create the file system, you can decrease your file system\'s throughput in Provisioned Throughput mode or change between the throughput modes, with certain time restrictions. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput">Specifying throughput with provisioned mode</a> in the <i>Amazon EFS User Guide</i>. </p> <p>Default is <code>bursting</code>.</p>',
        default: undefined,
      }),
    ),
    ProvisionedThroughputInMibps: t.Optional(
      t.Number({
        format: 'double',
        minimum: 1,
        description:
          'The throughput, measured in MiB/s, that you want to provision for a file system that you\'re creating. Valid values are 1-1024. Required if <code>ThroughputMode</code> is set to <code>provisioned</code>. The upper limit for throughput is 1024 MiB/s. To increase this limit, contact Amazon Web Services Support. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits">Amazon EFS quotas that you can increase</a> in the <i>Amazon EFS User Guide</i>.',
      }),
    ),
    AvailabilityZoneName: t.Optional(
      t.String({
        pattern: '.+',
        minLength: 1,
        maxLength: 64,
        description:
          '<p>Used to create a file system that uses One Zone storage classes. It specifies the Amazon Web Services Availability Zone in which to create the file system. Use the format <code>us-east-1a</code> to specify the Availability Zone. For more information about One Zone storage classes, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.</p> <note> <p>One Zone storage classes are not available in all Availability Zones in Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
      }),
    ),
    Backup: t.Optional(
      t.Boolean({
        description:
          '<p>Specifies whether automatic backups are enabled on the file system that you are creating. Set the value to <code>true</code> to enable automatic backups. If you are creating a file system that uses One Zone storage classes, automatic backups are enabled by default. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a> in the <i>Amazon EFS User Guide</i>.</p> <p>Default is <code>false</code>. However, if you specify an <code>AvailabilityZoneName</code>, the default is <code>true</code>.</p> <note> <p>Backup is not available in all Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description:
          'Use to create one or more tags associated with the file system. Each tag is a user-defined key-value pair. Name your file system on creation by including a <code>"Key":"Name","Value":"{value}"</code> key-value pair. Each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
      }),
    ),
  }),
  DescribeMountTargetsQuery: t.Object({
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ pattern: '.+', minLength: 1, maxLength: 128 })),
    FileSystemId: t.Optional(
      t.String({
        pattern:
          '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
        maxLength: 128,
      }),
    ),
    MountTargetId: t.Optional(
      t.String({ pattern: '^fsmt-[0-9a-f]{8,40}$', minLength: 13, maxLength: 45 }),
    ),
    AccessPointId: t.Optional(
      t.String({
        pattern:
          '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$',
        maxLength: 128,
      }),
    ),
  }),
  DescribeMountTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMountTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMountTargetBody: t.Object({
    FileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
      description: 'The ID of the file system for which to create the mount target.',
    }),
    SubnetId: t.String({
      pattern: '^subnet-[0-9a-f]{8,40}$',
      minLength: 15,
      maxLength: 47,
      description:
        "The ID of the subnet to add the mount target in. For file systems that use One Zone storage classes, use the subnet that is associated with the file system's Availability Zone.",
    }),
    IpAddress: t.Optional(
      t.String({
        pattern: '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$',
        minLength: 7,
        maxLength: 15,
        description: 'Valid IPv4 address within the address range of the specified subnet.',
      }),
    ),
    SecurityGroups: t.Optional(
      t.Array(SecurityGroupSchema, {
        maxItems: 100,
        description:
          'Up to five VPC security group IDs, of the form <code>sg-xxxxxxxx</code>. These must be for the same VPC as subnet specified.',
      }),
    ),
  }),
  CreateReplicationConfigurationParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  CreateReplicationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateReplicationConfigurationBody: t.Object({
    Destinations: t.Array(DestinationToCreateSchema, {
      description:
        'An array of destination configuration objects. Only one destination configuration object is supported.',
    }),
  }),
  DeleteReplicationConfigurationParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DeleteReplicationConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTagsParams: t.Object({
    FileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  CreateTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTagsBody: t.Object({
    Tags: t.Array(TagSchema, {
      description:
        'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair. ',
    }),
  }),
  DeleteAccessPointParams: t.Object({
    AccessPointId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DeleteAccessPointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFileSystemParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  UpdateFileSystemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateFileSystemBody: t.Object({
    ThroughputMode: t.Optional(
      t.UnionEnum(['bursting', 'provisioned', 'elastic'], {
        description:
          "(Optional) Updates the file system's throughput mode. If you're not updating your throughput mode, you don't need to provide this value in your request. If you are changing the <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>.",
        default: undefined,
      }),
    ),
    ProvisionedThroughputInMibps: t.Optional(
      t.Number({
        format: 'double',
        minimum: 1,
        description:
          '(Optional) Sets the amount of provisioned throughput, in MiB/s, for the file system. Valid values are 1-1024. If you are changing the throughput mode to provisioned, you must also provide the amount of provisioned throughput. Required if <code>ThroughputMode</code> is changed to <code>provisioned</code> on update.',
      }),
    ),
  }),
  DeleteFileSystemParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DeleteFileSystemHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeFileSystemPolicyParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DescribeFileSystemPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFileSystemPolicyParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  PutFileSystemPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFileSystemPolicyBody: t.Object({
    Policy: t.String({
      pattern: '[\\s\\S]+',
      minLength: 1,
      maxLength: 20000,
      description:
        'The <code>FileSystemPolicy</code> that you\'re creating. Accepts a JSON formatted policy definition. EFS file system policies have a 20,000 character limit. To find out more about the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">EFS Resource-based Policies</a>. ',
    }),
    BypassPolicyLockoutSafetyCheck: t.Optional(
      t.Boolean({
        description:
          '(Optional) A boolean that specifies whether or not to bypass the <code>FileSystemPolicy</code> lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future <code>PutFileSystemPolicy</code> requests on this file system. Set <code>BypassPolicyLockoutSafetyCheck</code> to <code>True</code> only when you intend to prevent the IAM principal that is making the request from making subsequent <code>PutFileSystemPolicy</code> requests on this file system. The default value is <code>False</code>. ',
      }),
    ),
  }),
  DeleteFileSystemPolicyParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DeleteFileSystemPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteMountTargetParams: t.Object({
    MountTargetId: t.String({ pattern: '^fsmt-[0-9a-f]{8,40}$', minLength: 13, maxLength: 45 }),
  }),
  DeleteMountTargetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteTagsParams: t.Object({
    FileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DeleteTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteTagsBody: t.Object({
    TagKeys: t.Array(TagKeySchema, {
      minItems: 1,
      maxItems: 50,
      description: 'A list of tag keys to delete.',
    }),
  }),
  DescribeAccountPreferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAccountPreferencesBody: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '.+',
        minLength: 1,
        maxLength: 128,
        description: 'Token used for pagination.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max results used for pagination.',
      }),
    ),
  }),
  PutAccountPreferencesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAccountPreferencesBody: t.Object({
    ResourceIdType: t.UnionEnum(['LONG_ID', 'SHORT_ID'], {
      description:
        'A preference indicating a choice to use 63bit/32bit IDs for all applicable resources.',
      default: undefined,
    }),
  }),
  DescribeBackupPolicyParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DescribeBackupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupPolicyParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  PutBackupPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutBackupPolicyBody: t.Object({
    BackupPolicy: t.Object(
      { Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])) },
      {
        description:
          'The backup policy for the file system used to create automatic daily backups. If status has a value of <code>ENABLED</code>, the file system is being automatically backed up. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a>.',
      },
    ),
  }),
  DescribeLifecycleConfigurationParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DescribeLifecycleConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutLifecycleConfigurationParams: t.Object({
    SourceFileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  PutLifecycleConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutLifecycleConfigurationBody: t.Object({
    LifecyclePolicies: t.Array(LifecyclePolicySchema, {
      maxItems: 2,
      description:
        "<p>An array of <code>LifecyclePolicy</code> objects that define the file system's <code>LifecycleConfiguration</code> object. A <code>LifecycleConfiguration</code> object informs EFS lifecycle management and EFS Intelligent-Tiering of the following:</p> <ul> <li> <p>When to move files in the file system from primary storage to the IA storage class.</p> </li> <li> <p>When to move files that are in IA storage to primary storage.</p> </li> </ul> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. See the example requests in the following section for more information.</p> </note>",
    }),
  }),
  DescribeMountTargetSecurityGroupsParams: t.Object({
    MountTargetId: t.String({ pattern: '^fsmt-[0-9a-f]{8,40}$', minLength: 13, maxLength: 45 }),
  }),
  DescribeMountTargetSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ModifyMountTargetSecurityGroupsParams: t.Object({
    MountTargetId: t.String({ pattern: '^fsmt-[0-9a-f]{8,40}$', minLength: 13, maxLength: 45 }),
  }),
  ModifyMountTargetSecurityGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ModifyMountTargetSecurityGroupsBody: t.Object({
    SecurityGroups: t.Optional(
      t.Array(SecurityGroupSchema, {
        maxItems: 100,
        description: 'An array of up to five VPC security group IDs.',
      }),
    ),
  }),
  DescribeReplicationConfigurationsQuery: t.Object({
    FileSystemId: t.Optional(
      t.String({
        pattern:
          '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
        maxLength: 128,
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '.+',
        minLength: 1,
        maxLength: 128,
        description: 'Token used for pagination.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max results used for pagination.',
      }),
    ),
  }),
  DescribeReplicationConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeTagsParams: t.Object({
    FileSystemId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  DescribeTagsQuery: t.Object({
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ pattern: '.+', minLength: 1, maxLength: 128 })),
  }),
  DescribeTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceParams: t.Object({
    ResourceId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point/fsap|file-system/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  ListTagsForResourceQuery: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Max results used for pagination.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '.+',
        minLength: 1,
        maxLength: 128,
        description: 'Token used for pagination.',
      }),
    ),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceParams: t.Object({
    ResourceId: t.String({
      pattern:
        '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point/fsap|file-system/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$',
      maxLength: 128,
    }),
  }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    Tags: t.Array(TagSchema, {
      description:
        'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair.',
    }),
  }),
} as const

export type _20150201Model = {
  [k in keyof typeof _20150201Model]: UnwrapSchema<(typeof _20150201Model)[k]>
}
