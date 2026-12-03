import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  StringSchema,
  SecurityGroupNameSchema,
  CreateVolumePermissionListSchema,
} from '../components'

export const actionModifySnapshotAttributeHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotAttribute',
    tbValidator(
      'query',
      Type.Object({
        Attribute: Type.Optional(
          Type.Union([Type.Literal('productCodes'), Type.Literal('createVolumePermission')]),
        ),
        CreateVolumePermission: Type.Optional(
          Type.Object(
            {
              Add: Type.Optional(
                Type.Intersect([
                  CreateVolumePermissionListSchema,
                  Type.Any({
                    description:
                      'Adds the specified Amazon Web Services account ID or group to the list.',
                  }),
                ]),
              ),
              Remove: Type.Optional(
                Type.Intersect([
                  CreateVolumePermissionListSchema,
                  Type.Any({
                    description:
                      'Removes the specified Amazon Web Services account ID or group from the list.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Describes modifications to the list of create volume permissions for a volume.',
            },
          ),
        ),
        UserGroup: Type.Optional(Type.Array(Type.Intersect([SecurityGroupNameSchema, Type.Any()]))),
        OperationType: Type.Optional(Type.Union([Type.Literal('add'), Type.Literal('remove')])),
        SnapshotId: Type.String(),
        UserId: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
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
        Action: Type.Literal('ModifySnapshotAttribute'),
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
    '/#Action=ModifySnapshotAttribute',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifySnapshotAttribute'),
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
