import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, LaunchPermissionListSchema } from '../components'

export const actionModifyImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyImageAttribute',
    tbValidator(
      'query',
      Type.Object({
        Attribute: Type.Optional(Type.String()),
        Description: Type.Optional(
          Type.Object(
            {
              Value: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The attribute value. The value is case-sensitive.' }),
                ]),
              ),
            },
            { description: 'Describes a value for a resource attribute that is a String.' },
          ),
        ),
        ImageId: Type.String(),
        LaunchPermission: Type.Optional(
          Type.Object(
            {
              Add: Type.Optional(
                Type.Intersect([
                  LaunchPermissionListSchema,
                  Type.Any({
                    description:
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to add to the list of launch permissions for the AMI.',
                  }),
                ]),
              ),
              Remove: Type.Optional(
                Type.Intersect([
                  LaunchPermissionListSchema,
                  Type.Any({
                    description:
                      'The Amazon Web Services account ID, organization ARN, or OU ARN to remove from the list of launch permissions for the AMI.',
                  }),
                ]),
              ),
            },
            { description: 'Describes a launch permission modification.' },
          ),
        ),
        OperationType: Type.Optional(Type.Union([Type.Literal('add'), Type.Literal('remove')])),
        ProductCode: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        UserGroup: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        UserId: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        Value: Type.Optional(Type.String()),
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
        OrganizationArn: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        OrganizationalUnitArn: Type.Optional(
          Type.Array(Type.Intersect([StringSchema, Type.Any()])),
        ),
        ImdsSupport: Type.Optional(
          Type.Object(
            {
              Value: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The attribute value. The value is case-sensitive.' }),
                ]),
              ),
            },
            { description: 'Describes a value for a resource attribute that is a String.' },
          ),
        ),
        Action: Type.Literal('ModifyImageAttribute'),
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
    '/#Action=ModifyImageAttribute',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyImageAttribute'),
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
