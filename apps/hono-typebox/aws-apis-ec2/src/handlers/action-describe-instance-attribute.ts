import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionDescribeInstanceAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceAttribute',
    tbValidator(
      'query',
      Type.Object({
        Attribute: Type.Union([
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
        InstanceId: Type.String(),
        Action: Type.Literal('DescribeInstanceAttribute'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeInstanceAttribute',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeInstanceAttribute'),
        Version: Type.Literal('2016-11-15'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
