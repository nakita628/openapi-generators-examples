import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const registerResourceHandler = new Hono().post(
  '/RegisterResource',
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
  tbValidator(
    'json',
    Type.Object({
      ResourceArn: Type.String({
        description: 'The Amazon Resource Name (ARN) of the resource that you want to register.',
      }),
      UseServiceLinkedRole: Type.Optional(
        Type.Boolean({
          description:
            '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
        }),
      ),
      RoleArn: Type.Optional(
        Type.String({
          pattern: 'arn:aws:iam::[0-9]*:role/.*',
          description: 'The identifier for the role that registers the resource.',
        }),
      ),
      WithFederation: Type.Optional(
        Type.Boolean({ description: 'Whether or not the resource is a federated resource.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
