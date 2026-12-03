import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema, StringSchema } from '../components'

export const actionCreateDbProxyEndpointHandler = new Hono()
  .get(
    '/#Action=CreateDBProxyEndpoint',
    tbValidator(
      'query',
      Type.Object({
        DBProxyName: Type.String({
          pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
          minLength: 1,
          maxLength: 63,
        }),
        DBProxyEndpointName: Type.String({
          pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
          minLength: 1,
          maxLength: 63,
        }),
        VpcSubnetIds: Type.Array(StringSchema),
        VpcSecurityGroupIds: Type.Optional(Type.Array(StringSchema)),
        TargetRole: Type.Optional(
          Type.Union([Type.Literal('READ_WRITE'), Type.Literal('READ_ONLY')]),
        ),
        Tags: Type.Optional(
          Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          }),
        ),
        Action: Type.Literal('CreateDBProxyEndpoint'),
        Version: Type.Literal('2014-10-31'),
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
    '/#Action=CreateDBProxyEndpoint',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateDBProxyEndpoint'),
        Version: Type.Literal('2014-10-31'),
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
