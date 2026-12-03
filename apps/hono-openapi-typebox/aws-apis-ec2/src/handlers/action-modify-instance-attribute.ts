import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StringSchema, SecurityGroupIdSchema, VolumeIdSchema, BlobSchema } from '../components'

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

export const actionModifyInstanceAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceAttribute',
    describeRoute({
      operationId: 'GET_ModifyInstanceAttribute',
      description:
        '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SourceDestCheck: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    }),
                  ]),
                ),
              },
              {
                description: 'Describes a value for a resource attribute that is a Boolean value.',
              },
            ),
          ),
          Attribute: Type.Optional(
            Type.Union([
              Type.Literal('instanceType'),
              Type.Literal('kernel'),
              Type.Literal('ramdisk'),
              Type.Literal('userData'),
              Type.Literal('disableApiTermination'),
              Type.Literal('instanceInitiatedShutdownBehavior'),
              Type.Literal('rootDeviceName'),
              Type.Literal('blockDeviceMapping'),
              Type.Literal('productCodes'),
              Type.Literal('sourceDestCheck'),
              Type.Literal('groupSet'),
              Type.Literal('ebsOptimized'),
              Type.Literal('sriovNetSupport'),
              Type.Literal('enaSupport'),
              Type.Literal('enclaveOptions'),
              Type.Literal('disableApiStop'),
            ]),
          ),
          BlockDeviceMapping: Type.Optional(
            Type.Array(
              Type.Intersect([
                Type.Object(
                  {
                    DeviceName: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({
                          description:
                            'The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).',
                        }),
                      ]),
                    ),
                    Ebs: Type.Optional(
                      Type.Intersect([
                        Type.Object(
                          {
                            DeleteOnTermination: Type.Optional(
                              Type.Intersect([
                                Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                Type.Any({
                                  description:
                                    'Indicates whether the volume is deleted on instance termination.',
                                }),
                              ]),
                            ),
                            VolumeId: Type.Optional(
                              Type.Intersect([
                                VolumeIdSchema,
                                Type.Any({ description: 'The ID of the EBS volume.' }),
                              ]),
                            ),
                          },
                          {
                            description:
                              'Describes information used to set up an EBS volume specified in a block device mapping.',
                          },
                        ),
                        Type.Any({
                          description:
                            'Parameters used to automatically set up EBS volumes when the instance is launched.',
                        }),
                      ]),
                    ),
                    NoDevice: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({
                          description:
                            'suppress the specified device included in the block device mapping.',
                        }),
                      ]),
                    ),
                    VirtualName: Type.Optional(
                      Type.Intersect([
                        StringSchema,
                        Type.Any({ description: 'The virtual device name.' }),
                      ]),
                    ),
                  },
                  { description: 'Describes a block device mapping entry.' },
                ),
                Type.Any(),
              ]),
            ),
          ),
          DisableApiTermination: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    }),
                  ]),
                ),
              },
              {
                description: 'Describes a value for a resource attribute that is a Boolean value.',
              },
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
          EbsOptimized: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    }),
                  ]),
                ),
              },
              {
                description: 'Describes a value for a resource attribute that is a Boolean value.',
              },
            ),
          ),
          EnaSupport: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    }),
                  ]),
                ),
              },
              {
                description: 'Describes a value for a resource attribute that is a Boolean value.',
              },
            ),
          ),
          GroupId: Type.Optional(Type.Array(Type.Intersect([SecurityGroupIdSchema, Type.Any()]))),
          InstanceId: Type.String(),
          InstanceInitiatedShutdownBehavior: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The attribute value. The value is case-sensitive.' }),
                  ]),
                ),
              },
              { description: 'Describes a value for a resource attribute that is a String.' },
            ),
          ),
          InstanceType: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The attribute value. The value is case-sensitive.' }),
                  ]),
                ),
              },
              { description: 'Describes a value for a resource attribute that is a String.' },
            ),
          ),
          Kernel: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The attribute value. The value is case-sensitive.' }),
                  ]),
                ),
              },
              { description: 'Describes a value for a resource attribute that is a String.' },
            ),
          ),
          Ramdisk: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The attribute value. The value is case-sensitive.' }),
                  ]),
                ),
              },
              { description: 'Describes a value for a resource attribute that is a String.' },
            ),
          ),
          SriovNetSupport: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({ description: 'The attribute value. The value is case-sensitive.' }),
                  ]),
                ),
              },
              { description: 'Describes a value for a resource attribute that is a String.' },
            ),
          ),
          UserData: Type.Optional(
            Type.Object({ Value: Type.Optional(Type.Intersect([BlobSchema, Type.Any()])) }),
          ),
          Value: Type.Optional(Type.String()),
          DisableApiStop: Type.Optional(
            Type.Object(
              {
                Value: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                    }),
                  ]),
                ),
              },
              {
                description: 'Describes a value for a resource attribute that is a Boolean value.',
              },
            ),
          ),
          Action: Type.Literal('ModifyInstanceAttribute'),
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
    '/#Action=ModifyInstanceAttribute',
    describeRoute({
      operationId: 'POST_ModifyInstanceAttribute',
      description:
        '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyInstanceAttribute'),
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
