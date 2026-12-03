import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'SourceDestCheck?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'Attribute?':
          "'instanceType' | 'kernel' | 'ramdisk' | 'userData' | 'disableApiTermination' | 'instanceInitiatedShutdownBehavior' | 'rootDeviceName' | 'blockDeviceMapping' | 'productCodes' | 'sourceDestCheck' | 'groupSet' | 'ebsOptimized' | 'sriovNetSupport' | 'enaSupport' | 'enclaveOptions' | 'disableApiStop'",
        'BlockDeviceMapping?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'DeviceName?': type(StringSchema).and(
                  type('unknown').describe(
                    'The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).',
                  ),
                ),
                'Ebs?': type(
                  type({
                    'DeleteOnTermination?': type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    ).and(
                      type('unknown').describe(
                        'Indicates whether the volume is deleted on instance termination.',
                      ),
                    ),
                    'VolumeId?': type(VolumeIdSchema).and(
                      type('unknown').describe('The ID of the EBS volume.'),
                    ),
                  }).describe(
                    'Describes information used to set up an EBS volume specified in a block device mapping.',
                  ),
                ).and(
                  type('unknown').describe(
                    'Parameters used to automatically set up EBS volumes when the instance is launched.',
                  ),
                ),
                'NoDevice?': type(StringSchema).and(
                  type('unknown').describe(
                    'suppress the specified device included in the block device mapping.',
                  ),
                ),
                'VirtualName?': type(StringSchema).and(
                  type('unknown').describe('The virtual device name.'),
                ),
              }).describe('Describes a block device mapping entry.'),
            ).and('unknown'),
          ).array(),
        ),
        'DisableApiTermination?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EbsOptimized?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'EnaSupport?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'GroupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SecurityGroupIdSchema).and('unknown')).array(),
        ),
        InstanceId: 'string',
        'InstanceInitiatedShutdownBehavior?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        'InstanceType?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        'Kernel?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        'Ramdisk?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        'SriovNetSupport?': type({
          'Value?': type(StringSchema).and(
            type('unknown').describe('The attribute value. The value is case-sensitive.'),
          ),
        }).describe('Describes a value for a resource attribute that is a String.'),
        'UserData?': type({ 'Value?': type(BlobSchema).and('unknown') }),
        'Value?': 'string',
        'DisableApiStop?': type({
          'Value?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        Action: "'ModifyInstanceAttribute'",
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
    '/#Action=ModifyInstanceAttribute',
    describeRoute({
      operationId: 'POST_ModifyInstanceAttribute',
      description:
        '<p>Modifies the specified attribute of the specified instance. You can specify only one attribute at a time.</p> <p> <b>Note: </b>Using this action to change the security groups associated with an elastic network interface (ENI) attached to an instance in a VPC can result in an error if the instance has more than one ENI. To change the security groups associated with an ENI attached to an instance that has multiple ENIs, we recommend that you use the <a>ModifyNetworkInterfaceAttribute</a> action.</p> <p>To modify some attributes, the instance must be stopped. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingAttributesWhileInstanceStopped.html">Modify a stopped instance</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'ModifyInstanceAttribute'", Version: "'2016-11-15'" })),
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
