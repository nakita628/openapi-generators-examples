import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  SubnetIdSchema,
  DiskImageFormatSchema,
  InstanceTypeSchema,
  ShutdownBehaviorSchema,
  SecurityGroupIdStringListSchema,
  SecurityGroupStringListSchema,
  PlacementGroupNameSchema,
  PlacementGroupIdSchema,
  ImportInstanceResultSchema,
  ArchitectureValuesSchema,
  UserDataSchema,
  ImportManifestUrlSchema,
  TenancySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ImportInstanceResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Description: Type.Optional(Type.String()),
          DiskImage: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  Description: Type.Optional(
                    Type.Intersect([
                      StringSchema,
                      Type.Any({ description: 'A description of the disk image.' }),
                    ]),
                  ),
                  Image: Type.Optional(
                    Type.Intersect([
                      Type.Object(
                        {
                          Bytes: Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The size of the disk image, in GiB.' }),
                          ]),
                          Format: Type.Intersect([
                            DiskImageFormatSchema,
                            Type.Any({ description: 'The disk image format.' }),
                          ]),
                          ImportManifestUrl: Type.Intersect([
                            ImportManifestUrlSchema,
                            Type.Any({
                              description:
                                '<p>A presigned URL for the import manifest stored in Amazon S3 and presented here as an Amazon S3 presigned URL. For information about creating a presigned URL for an Amazon S3 object, read the "Query String Request Authentication Alternative" section of the <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RESTAuthentication.html">Authenticating REST Requests</a> topic in the <i>Amazon Simple Storage Service Developer Guide</i>.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
                            }),
                          ]),
                        },
                        { description: 'Describes a disk image.' },
                      ),
                      Type.Any({ description: 'Information about the disk image.' }),
                    ]),
                  ),
                  Volume: Type.Optional(
                    Type.Intersect([
                      Type.Object(
                        {
                          Size: Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The size of the volume, in GiB.' }),
                          ]),
                        },
                        { description: 'Describes an EBS volume.' },
                      ),
                      Type.Any({ description: 'Information about the volume.' }),
                    ]),
                  ),
                },
                { description: 'Describes a disk image.' },
              ),
            ),
          ),
          DryRun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          LaunchSpecification: Type.Optional(
            Type.Object(
              {
                AdditionalInfo: Type.Optional(
                  Type.Intersect([StringSchema, Type.Any({ description: 'Reserved.' })]),
                ),
                Architecture: Type.Optional(
                  Type.Intersect([
                    ArchitectureValuesSchema,
                    Type.Any({ description: 'The architecture of the instance.' }),
                  ]),
                ),
                GroupIds: Type.Optional(
                  Type.Intersect([
                    SecurityGroupIdStringListSchema,
                    Type.Any({ description: 'The security group IDs.' }),
                  ]),
                ),
                GroupNames: Type.Optional(
                  Type.Intersect([
                    SecurityGroupStringListSchema,
                    Type.Any({ description: 'The security group names.' }),
                  ]),
                ),
                InstanceInitiatedShutdownBehavior: Type.Optional(
                  Type.Intersect([
                    ShutdownBehaviorSchema,
                    Type.Any({
                      description:
                        'Indicates whether an instance stops or terminates when you initiate shutdown from the instance (using the operating system command for system shutdown).',
                    }),
                  ]),
                ),
                InstanceType: Type.Optional(
                  Type.Intersect([
                    InstanceTypeSchema,
                    Type.Any({
                      description:
                        'The instance type. For more information about the instance types that you can import, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmie_prereqs.html#vmimport-instance-types">Instance Types</a> in the VM Import/Export User Guide.',
                    }),
                  ]),
                ),
                Monitoring: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({ description: 'Indicates whether monitoring is enabled.' }),
                  ]),
                ),
                Placement: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        AvailabilityZone: Type.Optional(
                          Type.Intersect([
                            StringSchema,
                            Type.Any({
                              description:
                                '<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                            }),
                          ]),
                        ),
                        Affinity: Type.Optional(
                          Type.Intersect([
                            StringSchema,
                            Type.Any({
                              description:
                                '<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                            }),
                          ]),
                        ),
                        GroupName: Type.Optional(
                          Type.Intersect([
                            PlacementGroupNameSchema,
                            Type.Any({
                              description:
                                "The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.",
                            }),
                          ]),
                        ),
                        PartitionNumber: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({
                              description:
                                '<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                            }),
                          ]),
                        ),
                        HostId: Type.Optional(
                          Type.Intersect([
                            StringSchema,
                            Type.Any({
                              description:
                                '<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a> or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a>.</p>',
                            }),
                          ]),
                        ),
                        Tenancy: Type.Optional(
                          Type.Intersect([
                            TenancySchema,
                            Type.Any({
                              description:
                                '<p>The tenancy of the instance (if the instance is running in a VPC). An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html">ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>',
                            }),
                          ]),
                        ),
                        SpreadDomain: Type.Optional(
                          Type.Intersect([
                            StringSchema,
                            Type.Any({ description: 'Reserved for future use.' }),
                          ]),
                        ),
                        HostResourceGroupArn: Type.Optional(
                          Type.Intersect([
                            StringSchema,
                            Type.Any({
                              description:
                                '<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet">CreateFleet</a>.</p>',
                            }),
                          ]),
                        ),
                        GroupId: Type.Optional(
                          Type.Intersect([
                            PlacementGroupIdSchema,
                            Type.Any({
                              description:
                                "The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.",
                            }),
                          ]),
                        ),
                      },
                      { description: 'Describes the placement of an instance.' },
                    ),
                    Type.Any({ description: 'The placement information for the instance.' }),
                  ]),
                ),
                PrivateIpAddress: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '[EC2-VPC] An available IP address from the IP address range of the subnet.',
                    }),
                  ]),
                ),
                SubnetId: Type.Optional(
                  Type.Intersect([
                    SubnetIdSchema,
                    Type.Any({
                      description:
                        '[EC2-VPC] The ID of the subnet in which to launch the instance.',
                    }),
                  ]),
                ),
                UserData: Type.Optional(
                  Type.Intersect([
                    UserDataSchema,
                    Type.Any({
                      description:
                        'The Base64-encoded user data to make available to the instance.',
                    }),
                  ]),
                ),
              },
              { description: 'Describes the launch specification for VM import.' },
            ),
          ),
          Platform: Type.Literal('Windows'),
          Action: Type.Literal('ImportInstance'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(ImportInstanceResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ImportInstance'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
