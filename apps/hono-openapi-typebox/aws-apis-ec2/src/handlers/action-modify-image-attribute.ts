import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StringSchema, LaunchPermissionListSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionModifyImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyImageAttribute',
    describeRoute({
      operationId: 'GET_ModifyImageAttribute',
      description:
        '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyImageAttribute',
    describeRoute({
      operationId: 'POST_ModifyImageAttribute',
      description:
        '<p>Modifies the specified attribute of the specified AMI. You can specify only one attribute at a time.</p> <p>To specify the attribute, you can use the <code>Attribute</code> parameter, or one of the following parameters: <code>Description</code>, <code>ImdsSupport</code>, or <code>LaunchPermission</code>.</p> <p>Images with an Amazon Web Services Marketplace product code cannot be made public.</p> <p>To enable the SriovNetSupport enhanced networking attribute of an image, enable SriovNetSupport on an instance and create an AMI from the instance.</p>',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyImageAttribute'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
