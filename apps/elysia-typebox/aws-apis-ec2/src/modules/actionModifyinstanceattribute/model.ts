import { t, type UnwrapSchema } from 'elysia'
import {
  BlobSchema,
  BooleanSchema,
  InstanceBlockDeviceMappingSpecificationSchema,
  StringSchema,
} from '../../components/schemas'

export const ActionModifyinstanceattributeModel = {
  GET_ModifyInstanceAttributeQuery: t.Object({
    SourceDestCheck: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    Attribute: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    BlockDeviceMapping: t.Optional(
      t.Array(t.Intersect([InstanceBlockDeviceMappingSpecificationSchema, t.Unknown()])),
    ),
    DisableApiTermination: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    EbsOptimized: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    EnaSupport: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    GroupId: t.Optional(t.Array(t.String())),
    InstanceId: t.String(),
    InstanceInitiatedShutdownBehavior: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    InstanceType: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    Kernel: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    Ramdisk: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    SriovNetSupport: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a String.' },
      ),
    ),
    UserData: t.Optional(
      t.ObjectString({ Value: t.Optional(t.Intersect([BlobSchema, t.Unknown()])) }),
    ),
    Value: t.Optional(t.String()),
    DisableApiStop: t.Optional(
      t.ObjectString(
        { Value: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
        { description: 'Describes a value for a resource attribute that is a Boolean value.' },
      ),
    ),
    Action: t.Literal('ModifyInstanceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstanceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstanceAttributeQuery: t.Object({
    Action: t.Literal('ModifyInstanceAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstanceAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstanceattributeModel = {
  [k in keyof typeof ActionModifyinstanceattributeModel]: UnwrapSchema<
    (typeof ActionModifyinstanceattributeModel)[k]
  >
}
