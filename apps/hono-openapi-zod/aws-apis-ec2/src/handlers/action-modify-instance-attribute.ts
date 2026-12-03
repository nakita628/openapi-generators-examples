import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringSchema, SecurityGroupIdSchema, VolumeIdSchema, BlobSchema } from '../components'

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
      z.object({
        SourceDestCheck: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        Attribute: z
          .enum([
            'instanceType',
            'kernel',
            'ramdisk',
            'userData',
            'disableApiTermination',
            'instanceInitiatedShutdownBehavior',
            'rootDeviceName',
            'blockDeviceMapping',
            'productCodes',
            'sourceDestCheck',
            'groupSet',
            'ebsOptimized',
            'sriovNetSupport',
            'enaSupport',
            'enclaveOptions',
            'disableApiStop',
          ])
          .exactOptional(),
        BlockDeviceMapping: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    DeviceName: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).',
                          }),
                      )
                      .exactOptional(),
                    Ebs: z
                      .intersection(
                        z
                          .object({
                            DeleteOnTermination: z
                              .intersection(
                                z.stringbool(),
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Indicates whether the volume is deleted on instance termination.',
                                  }),
                              )
                              .exactOptional(),
                            VolumeId: z
                              .intersection(
                                VolumeIdSchema,
                                z.any().meta({ description: 'The ID of the EBS volume.' }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Describes information used to set up an EBS volume specified in a block device mapping.',
                          }),
                        z
                          .any()
                          .meta({
                            description:
                              'Parameters used to automatically set up EBS volumes when the instance is launched.',
                          }),
                      )
                      .exactOptional(),
                    NoDevice: z
                      .intersection(
                        StringSchema,
                        z
                          .any()
                          .meta({
                            description:
                              'suppress the specified device included in the block device mapping.',
                          }),
                      )
                      .exactOptional(),
                    VirtualName: z
                      .intersection(
                        StringSchema,
                        z.any().meta({ description: 'The virtual device name.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({ description: 'Describes a block device mapping entry.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        DisableApiTermination: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        EbsOptimized: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        EnaSupport: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        GroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        InstanceId: z.string(),
        InstanceInitiatedShutdownBehavior: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        InstanceType: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        Kernel: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        Ramdisk: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        SriovNetSupport: z
          .object({
            Value: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The attribute value. The value is case-sensitive.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a value for a resource attribute that is a String.' })
          .exactOptional(),
        UserData: z
          .object({ Value: z.intersection(BlobSchema, z.any()).exactOptional() })
          .exactOptional(),
        Value: z.string().exactOptional(),
        DisableApiStop: z
          .object({
            Value: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes a value for a resource attribute that is a Boolean value.',
          })
          .exactOptional(),
        Action: z.literal('ModifyInstanceAttribute'),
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
    '/#Action=ModifyInstanceAttribute',
    describeRoute({
      operationId: 'POST_ModifyInstanceAttribute',
      description:
        '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('ModifyInstanceAttribute'), Version: z.literal('2016-11-15') }),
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
