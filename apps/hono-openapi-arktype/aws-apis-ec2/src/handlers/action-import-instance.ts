import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'Description?': 'string',
        'DiskImage?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'Description?': type(StringSchema).and(
                type('unknown').describe('A description of the disk image.'),
              ),
              'Image?': type(
                type({
                  Bytes: type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  ).and(type('unknown').describe('The size of the disk image, in GiB.')),
                  Format: type(DiskImageFormatSchema).and(
                    type('unknown').describe('The disk image format.'),
                  ),
                  ImportManifestUrl: type(ImportManifestUrlSchema).and(
                    type('unknown').describe(
                      '<p>A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3 presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the "Query String Request Authentication Alternative" section of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">Authenticating REST Requests</a> topic in the <i>Amazon Simple Storage Service Developer Guide</i>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
                    ),
                  ),
                }).describe('Describes a disk image.'),
              ).and(type('unknown').describe('Information about the disk image.')),
              'Volume?': type(
                type({
                  Size: type(
                    type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                  ).and(type('unknown').describe('The size of the volume, in GiB.')),
                }).describe('Describes an EBS volume.'),
              ).and(type('unknown').describe('Information about the volume.')),
            }).describe('Describes a disk image.'),
          ).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'LaunchSpecification?': type({
          'AdditionalInfo?': type(StringSchema).and(type('unknown').describe('Reserved.')),
          'Architecture?': type(ArchitectureValuesSchema).and(
            type('unknown').describe('The architecture of the instance.'),
          ),
          'GroupIds?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(SecurityGroupIdSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('The security group IDs.')),
          'GroupNames?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(SecurityGroupNameSchema).and('unknown')).array(),
            ),
          ).and(type('unknown').describe('The security group names.')),
          'InstanceInitiatedShutdownBehavior?': type(ShutdownBehaviorSchema).and(
            type('unknown').describe(
              'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
            ),
          ),
          'InstanceType?': type(InstanceTypeSchema).and(
            type('unknown').describe(
              'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
            ),
          ),
          'Monitoring?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Indicates whether monitoring is enabled.')),
          'Placement?': type(
            type({
              'AvailabilityZone?': type(StringSchema).and(
                type('unknown').describe(
                  '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                ),
              ),
              'Affinity?': type(StringSchema).and(
                type('unknown').describe(
                  '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                ),
              ),
              'GroupName?': type(PlacementGroupNameSchema).and(
                type('unknown').describe(
                  "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
                ),
              ),
              'PartitionNumber?': type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              ).and(
                type('unknown').describe(
                  '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                ),
              ),
              'HostId?': type(StringSchema).and(
                type('unknown').describe(
                  '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                ),
              ),
              'Tenancy?': type(TenancySchema).and(
                type('unknown').describe(
                  '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
                ),
              ),
              'SpreadDomain?': type(StringSchema).and(
                type('unknown').describe('Reserved for future use.'),
              ),
              'HostResourceGroupArn?': type(StringSchema).and(
                type('unknown').describe(
                  '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                ),
              ),
              'GroupId?': type(PlacementGroupIdSchema).and(
                type('unknown').describe(
                  "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
                ),
              ),
            }).describe('Describes the placement of an instance.'),
          ).and(type('unknown').describe('The placement information for the instance.')),
          'PrivateIpAddress?': type(StringSchema).and(
            type('unknown').describe(
              '[EC2-VPC] An available IP address from the IP address range of the subnet.',
            ),
          ),
          'SubnetId?': type(SubnetIdSchema).and(
            type('unknown').describe(
              '[EC2-VPC] The ID of the subnet in which to launch the instance.',
            ),
          ),
          'UserData?': type(UserDataSchema).and(
            type('unknown').describe(
              'The Base64-encoded user data to make available to the instance.',
            ),
          ),
        }).describe('Describes the launch specification for VM import.'),
        Platform: "'Windows'",
        Action: "'ImportInstance'",
        Version: "'2016-11-15'",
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
    validator('query', type({ Action: "'ImportInstance'", Version: "'2016-11-15'" })),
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
