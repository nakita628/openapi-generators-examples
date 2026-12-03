import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const actionReplaceIamInstanceProfileAssociationHandler = new Hono()
  .get(
    '/#Action=ReplaceIamInstanceProfileAssociation',
    tbValidator(
      'query',
      Type.Object({
        IamInstanceProfile: Type.Object(
          {
            Arn: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({
                  description: 'The Amazon Resource Name (ARN) of the instance profile.',
                }),
              ]),
            ),
            Name: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({ description: 'The name of the instance profile.' }),
              ]),
            ),
          },
          { description: 'Describes an IAM instance profile.' },
        ),
        AssociationId: Type.String(),
        Action: Type.Literal('ReplaceIamInstanceProfileAssociation'),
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
    '/#Action=ReplaceIamInstanceProfileAssociation',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ReplaceIamInstanceProfileAssociation'),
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
