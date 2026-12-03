import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { InstanceIdListSchema, TagListSchema, DedicatedHostIdListSchema } from '../components'

export const actionAssociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=AssociateInstanceEventWindow',
    tbValidator(
      'query',
      Type.Object({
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
        InstanceEventWindowId: Type.String(),
        AssociationTarget: Type.Object(
          {
            InstanceIds: Type.Optional(
              Type.Intersect([
                InstanceIdListSchema,
                Type.Any({
                  description:
                    "The IDs of the instances to associate with the event window. If the instance is on a Dedicated Host, you can't specify the Instance ID parameter; you must use the Dedicated Host ID parameter.",
                }),
              ]),
            ),
            InstanceTags: Type.Optional(
              Type.Intersect([
                TagListSchema,
                Type.Any({
                  description:
                    'The instance tags to associate with the event window. Any instances associated with the tags will be associated with the event window.',
                }),
              ]),
            ),
            DedicatedHostIds: Type.Optional(
              Type.Intersect([
                DedicatedHostIdListSchema,
                Type.Any({
                  description: 'The IDs of the Dedicated Hosts to associate with the event window.',
                }),
              ]),
            ),
          },
          {
            description:
              'One or more targets associated with the specified event window. Only one <i>type</i> of target (instance ID, instance tag, or Dedicated Host ID) can be associated with an event window.',
          },
        ),
        Action: Type.Literal('AssociateInstanceEventWindow'),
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
    '/#Action=AssociateInstanceEventWindow',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('AssociateInstanceEventWindow'),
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
