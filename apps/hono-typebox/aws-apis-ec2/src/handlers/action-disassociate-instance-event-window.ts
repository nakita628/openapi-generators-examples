import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { InstanceIdListSchema, TagListSchema, DedicatedHostIdListSchema } from '../components'

export const actionDisassociateInstanceEventWindowHandler = new Hono()
  .get(
    '/#Action=DisassociateInstanceEventWindow',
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
                  description: 'The IDs of the instances to disassociate from the event window.',
                }),
              ]),
            ),
            InstanceTags: Type.Optional(
              Type.Intersect([
                TagListSchema,
                Type.Any({
                  description:
                    'The instance tags to disassociate from the event window. Any instances associated with the tags will be disassociated from the event window.',
                }),
              ]),
            ),
            DedicatedHostIds: Type.Optional(
              Type.Intersect([
                DedicatedHostIdListSchema,
                Type.Any({
                  description:
                    'The IDs of the Dedicated Hosts to disassociate from the event window.',
                }),
              ]),
            ),
          },
          { description: 'The targets to disassociate from the specified event window.' },
        ),
        Action: Type.Literal('DisassociateInstanceEventWindow'),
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
    '/#Action=DisassociateInstanceEventWindow',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('DisassociateInstanceEventWindow'),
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
