import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  DiskImageFormatSchema,
  InstanceTypeSchema,
  ShutdownBehaviorSchema,
  PlacementGroupNameSchema,
  PlacementGroupIdSchema,
  SecurityGroupNameSchema,
  ImportInstanceResultSchema,
  ArchitectureValuesSchema,
  UserDataSchema,
  ImportManifestUrlSchema,
  TenancySchema,
} from '../components'

export const actionImportInstanceHandler = new Hono()
  .get(
    '/#Action=ImportInstance',
    describeRoute({
      operationId: 'GET_ImportInstance',
      description:
        '<p>Creates an import instance task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#UsingVirtualMachinesinAmazonEC2">Importing a VM to Amazon EC2</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImportInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Description: z.string().exactOptional(),
        DiskImage: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  Description: z
                    .intersection(
                      StringSchema,
                      z.any().meta({ description: 'A description of the disk image.' }),
                    )
                    .exactOptional(),
                  Image: z
                    .intersection(
                      z
                        .object({
                          Bytes: z.intersection(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.any().meta({ description: 'The size of the disk image, in GiB.' }),
                          ),
                          Format: z.intersection(
                            DiskImageFormatSchema,
                            z.any().meta({ description: 'The disk image format.' }),
                          ),
                          ImportManifestUrl: z.intersection(
                            ImportManifestUrlSchema,
                            z
                              .any()
                              .meta({
                                description:
                                  '<p>A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3 presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the "Query String Request Authentication Alternative" section of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">Authenticating REST Requests</a> topic in the <i>Amazon Simple Storage Service Developer Guide</i>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
                              }),
                          ),
                        })
                        .meta({ description: 'Describes a disk image.' }),
                      z.any().meta({ description: 'Information about the disk image.' }),
                    )
                    .exactOptional(),
                  Volume: z
                    .intersection(
                      z
                        .object({
                          Size: z.intersection(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            ),
                            z.any().meta({ description: 'The size of the volume, in GiB.' }),
                          ),
                        })
                        .meta({ description: 'Describes an EBS volume.' }),
                      z.any().meta({ description: 'Information about the volume.' }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'Describes a disk image.' }),
            ),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        LaunchSpecification: z
          .object({
            AdditionalInfo: z
              .intersection(StringSchema, z.any().meta({ description: 'Reserved.' }))
              .exactOptional(),
            Architecture: z
              .intersection(
                ArchitectureValuesSchema,
                z.any().meta({ description: 'The architecture of the instance.' }),
              )
              .exactOptional(),
            GroupIds: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SecurityGroupIdSchema, z.any())),
                ),
                z.any().meta({ description: 'The security group IDs.' }),
              )
              .exactOptional(),
            GroupNames: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(SecurityGroupNameSchema, z.any())),
                ),
                z.any().meta({ description: 'The security group names.' }),
              )
              .exactOptional(),
            InstanceInitiatedShutdownBehavior: z
              .intersection(
                ShutdownBehaviorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
                  }),
              )
              .exactOptional(),
            InstanceType: z
              .intersection(
                InstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
                  }),
              )
              .exactOptional(),
            Monitoring: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Indicates whether monitoring is enabled.' }),
              )
              .exactOptional(),
            Placement: z
              .intersection(
                z
                  .object({
                    AvailabilityZone: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                          }),
                      )
                      .exactOptional(),
                    Affinity: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                          }),
                      )
                      .exactOptional(),
                    GroupName: z
                      .intersection(
                        PlacementGroupNameSchema,
                        z
                          .any()
                          .meta({
                            description:
                              "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
                          }),
                      )
                      .exactOptional(),
                    PartitionNumber: z
                      .intersection(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                          }),
                      )
                      .exactOptional(),
                    HostId: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                          }),
                      )
                      .exactOptional(),
                    Tenancy: z
                      .intersection(
                        TenancySchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
                          }),
                      )
                      .exactOptional(),
                    SpreadDomain: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'Reserved for future use.' }),
                      )
                      .exactOptional(),
                    HostResourceGroupArn: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                          }),
                      )
                      .exactOptional(),
                    GroupId: z
                      .intersection(
                        PlacementGroupIdSchema,
                        z
                          .any()
                          .meta({
                            description:
                              "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
                          }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes the placement of an instance.' }),
                z.any().meta({ description: 'The placement information for the instance.' }),
              )
              .exactOptional(),
            PrivateIpAddress: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '[EC2-VPC] An available IP address from the IP address range of the subnet.',
                  }),
              )
              .exactOptional(),
            SubnetId: z
              .intersection(
                SubnetIdSchema,
                z
                  .any()
                  .meta({
                    description: '[EC2-VPC] The ID of the subnet in which to launch the instance.',
                  }),
              )
              .exactOptional(),
            UserData: z
              .intersection(
                UserDataSchema,
                z
                  .any()
                  .meta({
                    description: 'The Base64-encoded user data to make available to the instance.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the launch specification for VM import.' })
          .exactOptional(),
        Platform: z.literal('Windows'),
        Action: z.literal('ImportInstance'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=ImportInstance',
    describeRoute({
      operationId: 'POST_ImportInstance',
      description:
        '<p>Creates an import instance task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#UsingVirtualMachinesinAmazonEC2">Importing a VM to Amazon EC2</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImportInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ImportInstance'), Version: z.literal('2016-11-15') }),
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
