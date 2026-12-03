import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlobSchema,
  BooleanSchema,
  InstanceBlockDeviceMappingSpecificationSchema,
  SecurityGroupIdSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceAttributeRouter = t.router({
  getActionModifyInstanceAttribute: t.procedure
    .input(
      type({
        'SourceDestCheck?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'Attribute?':
          "'instanceType' | 'kernel' | 'ramdisk' | 'userData' | 'disableApiTermination' | 'instanceInitiatedShutdownBehavior' | 'rootDeviceName' | 'blockDeviceMapping' | 'productCodes' | 'sourceDestCheck' | 'groupSet' | 'ebsOptimized' | 'sriovNetSupport' | 'enaSupport' | 'enclaveOptions' | 'disableApiStop'",
        'BlockDeviceMapping?': type(
          type(InstanceBlockDeviceMappingSpecificationSchema).and('unknown'),
        ).array(),
        'DisableApiTermination?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'DryRun?': 'boolean',
        'EbsOptimized?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'EnaSupport?': type({
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        'GroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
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
          'Value?': type(BooleanSchema).and(
            type('unknown').describe(
              'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
            ),
          ),
        }).describe('Describes a value for a resource attribute that is a Boolean value.'),
        Action: "'ModifyInstanceAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceAttribute: t.procedure
    .input(type({ Action: "'ModifyInstanceAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
