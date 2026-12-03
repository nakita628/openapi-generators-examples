import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OptionSpecificationSchema } from '../components'

export const actionDescribeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeConfigurationOptions',
    tbValidator(
      'query',
      Type.Object({
        ApplicationName: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        TemplateName: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
        EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        SolutionStackName: Type.Optional(Type.String()),
        PlatformArn: Type.Optional(Type.String()),
        Options: Type.Optional(Type.Array(OptionSpecificationSchema)),
        Action: Type.Literal('DescribeConfigurationOptions'),
        Version: Type.Literal('2010-12-01'),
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
    '/#Action=DescribeConfigurationOptions',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DescribeConfigurationOptions'),
        Version: Type.Literal('2010-12-01'),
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
