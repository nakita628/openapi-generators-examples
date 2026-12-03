import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  Igmpv2SupportValueSchema,
  StaticSourcesSupportValueSchema,
  AutoAcceptSharedAssociationsValueSchema,
} from '../components'

export const actionCreateTransitGatewayMulticastDomainHandler = new Hono()
  .get(
    '/#Action=CreateTransitGatewayMulticastDomain',
    tbValidator(
      'query',
      Type.Object({
        TransitGatewayId: Type.String(),
        Options: Type.Optional(
          Type.Object(
            {
              Igmpv2Support: Type.Optional(
                Type.Intersect([
                  Igmpv2SupportValueSchema,
                  Type.Any({
                    description:
                      'Specify whether to enable Internet Group Management Protocol (IGMP) version 2 for the transit gateway multicast domain.',
                  }),
                ]),
              ),
              StaticSourcesSupport: Type.Optional(
                Type.Intersect([
                  StaticSourcesSupportValueSchema,
                  Type.Any({
                    description:
                      'Specify whether to enable support for statically configuring multicast group sources for a domain.',
                  }),
                ]),
              ),
              AutoAcceptSharedAssociations: Type.Optional(
                Type.Intersect([
                  AutoAcceptSharedAssociationsValueSchema,
                  Type.Any({
                    description:
                      'Indicates whether to automatically accept cross-account subnet associations that are associated with the transit gateway multicast domain.',
                  }),
                ]),
              ),
            },
            { description: 'The options for the transit gateway multicast domain.' },
          ),
        ),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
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
        Action: Type.Literal('CreateTransitGatewayMulticastDomain'),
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
    '/#Action=CreateTransitGatewayMulticastDomain',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateTransitGatewayMulticastDomain'),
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
