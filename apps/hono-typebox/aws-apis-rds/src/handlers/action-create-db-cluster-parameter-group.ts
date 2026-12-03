import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagSchema } from '../components'

export const actionCreateDbClusterParameterGroupHandler = new Hono()
  .get(
    '/#Action=CreateDBClusterParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        DBClusterParameterGroupName: Type.String(),
        DBParameterGroupFamily: Type.String(),
        Description: Type.String(),
        Tags: Type.Optional(
          Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          }),
        ),
        Action: Type.Literal('CreateDBClusterParameterGroup'),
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
    '/#Action=CreateDBClusterParameterGroup',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateDBClusterParameterGroup'),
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
