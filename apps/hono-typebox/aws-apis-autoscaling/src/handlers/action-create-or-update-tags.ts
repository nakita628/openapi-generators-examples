import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { XmlStringSchema, TagKeySchema, TagValueSchema } from '../components'

export const actionCreateOrUpdateTagsHandler = new Hono()
  .get(
    '/#Action=CreateOrUpdateTags',
    tbValidator(
      'query',
      Type.Object({
        Tags: Type.Array(
          Type.Object(
            {
              ResourceId: Type.Optional(
                Type.Intersect([
                  XmlStringSchema,
                  Type.Any({ description: 'The name of the Auto Scaling group.' }),
                ]),
              ),
              ResourceType: Type.Optional(
                Type.Intersect([
                  XmlStringSchema,
                  Type.Any({
                    description:
                      'The type of resource. The only supported value is <code>auto-scaling-group</code>.',
                  }),
                ]),
              ),
              Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The tag key.' })]),
              Value: Type.Optional(
                Type.Intersect([TagValueSchema, Type.Any({ description: 'The tag value.' })]),
              ),
              PropagateAtLaunch: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      'Determines whether the tag is added to new instances as they are launched in the group.',
                  }),
                ]),
              ),
            },
            { description: 'Describes a tag for an Auto Scaling group.' },
          ),
        ),
        Action: Type.Literal('CreateOrUpdateTags'),
        Version: Type.Literal('2011-01-01'),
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
    '/#Action=CreateOrUpdateTags',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateOrUpdateTags'),
        Version: Type.Literal('2011-01-01'),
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
