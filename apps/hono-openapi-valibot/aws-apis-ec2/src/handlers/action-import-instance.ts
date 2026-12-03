import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Description: v.optional(v.string()),
        DiskImage: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    Description: v.intersect([
                      StringSchema,
                      v.pipe(v.any(), v.description('A description of the disk image.')),
                    ]),
                    Image: v.intersect([
                      v.pipe(
                        v.object({
                          Bytes: v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            v.pipe(v.any(), v.description('The size of the disk image, in GiB.')),
                          ]),
                          Format: v.intersect([
                            DiskImageFormatSchema,
                            v.pipe(v.any(), v.description('The disk image format.')),
                          ]),
                          ImportManifestUrl: v.intersect([
                            ImportManifestUrlSchema,
                            v.pipe(
                              v.any(),
                              v.description(
                                '<p>A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3 presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the "Query String Request Authentication Alternative" section of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">Authenticating REST Requests</a> topic in the <i>Amazon Simple Storage Service Developer Guide</i>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
                              ),
                            ),
                          ]),
                        }),
                        v.description('Describes a disk image.'),
                      ),
                      v.pipe(v.any(), v.description('Information about the disk image.')),
                    ]),
                    Volume: v.intersect([
                      v.pipe(
                        v.object({
                          Size: v.intersect([
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            v.pipe(v.any(), v.description('The size of the volume, in GiB.')),
                          ]),
                        }),
                        v.description('Describes an EBS volume.'),
                      ),
                      v.pipe(v.any(), v.description('Information about the volume.')),
                    ]),
                  }),
                ),
                v.description('Describes a disk image.'),
              ),
            ),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        LaunchSpecification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdditionalInfo: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('Reserved.')),
                ]),
                Architecture: v.intersect([
                  ArchitectureValuesSchema,
                  v.pipe(v.any(), v.description('The architecture of the instance.')),
                ]),
                GroupIds: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('The security group IDs.')),
                ]),
                GroupNames: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([SecurityGroupNameSchema, v.any()])),
                  ),
                  v.pipe(v.any(), v.description('The security group names.')),
                ]),
                InstanceInitiatedShutdownBehavior: v.intersect([
                  ShutdownBehaviorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
                    ),
                  ),
                ]),
                InstanceType: v.intersect([
                  InstanceTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
                    ),
                  ),
                ]),
                Monitoring: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(v.any(), v.description('Indicates whether monitoring is enabled.')),
                ]),
                Placement: v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        AvailabilityZone: v.intersect([
                          StringSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                            ),
                          ),
                        ]),
                        Affinity: v.intersect([
                          StringSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                            ),
                          ),
                        ]),
                        GroupName: v.intersect([
                          PlacementGroupNameSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
                            ),
                          ),
                        ]),
                        PartitionNumber: v.intersect([
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                            ),
                          ),
                        ]),
                        HostId: v.intersect([
                          StringSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                            ),
                          ),
                        ]),
                        Tenancy: v.intersect([
                          TenancySchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
                            ),
                          ),
                        ]),
                        SpreadDomain: v.intersect([
                          StringSchema,
                          v.pipe(v.any(), v.description('Reserved for future use.')),
                        ]),
                        HostResourceGroupArn: v.intersect([
                          StringSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                            ),
                          ),
                        ]),
                        GroupId: v.intersect([
                          PlacementGroupIdSchema,
                          v.pipe(
                            v.any(),
                            v.description(
                              "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
                            ),
                          ),
                        ]),
                      }),
                    ),
                    v.description('Describes the placement of an instance.'),
                  ),
                  v.pipe(v.any(), v.description('The placement information for the instance.')),
                ]),
                PrivateIpAddress: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[EC2-VPC] An available IP address from the IP address range of the subnet.',
                    ),
                  ),
                ]),
                SubnetId: v.intersect([
                  SubnetIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '[EC2-VPC] The ID of the subnet in which to launch the instance.',
                    ),
                  ),
                ]),
                UserData: v.intersect([
                  UserDataSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Base64-encoded user data to make available to the instance.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes the launch specification for VM import.'),
          ),
        ),
        Platform: v.literal('Windows'),
        Action: v.literal('ImportInstance'),
        Version: v.literal('2016-11-15'),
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
      v.object({ Action: v.literal('ImportInstance'), Version: v.literal('2016-11-15') }),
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
