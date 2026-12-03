import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  VerifiedAccessEndpointProtocolSchema,
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
} from '../components'

export const actionModifyVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessEndpoint',
    tbValidator(
      'query',
      Type.Object({
        VerifiedAccessEndpointId: Type.String(),
        VerifiedAccessGroupId: Type.Optional(Type.String()),
        LoadBalancerOptions: Type.Optional(
          Type.Object(
            {
              SubnetIds: Type.Optional(
                Type.Intersect([
                  ModifyVerifiedAccessEndpointSubnetIdListSchema,
                  Type.Any({ description: 'The IDs of the subnets.' }),
                ]),
              ),
              Protocol: Type.Optional(
                Type.Intersect([
                  VerifiedAccessEndpointProtocolSchema,
                  Type.Any({ description: 'The IP protocol.' }),
                ]),
              ),
              Port: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 65535,
                      () => 'must be <= 65535',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({ description: 'The IP port number.' }),
                ]),
              ),
            },
            {
              description:
                'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
            },
          ),
        ),
        NetworkInterfaceOptions: Type.Optional(
          Type.Object(
            {
              Protocol: Type.Optional(
                Type.Intersect([
                  VerifiedAccessEndpointProtocolSchema,
                  Type.Any({ description: 'The IP protocol.' }),
                ]),
              ),
              Port: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 65535,
                      () => 'must be <= 65535',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Any({ description: 'The IP port number.' }),
                ]),
              ),
            },
            { description: 'Options for a network-interface type Verified Access endpoint.' },
          ),
        ),
        Description: Type.Optional(Type.String()),
        ClientToken: Type.Optional(Type.String()),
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
        Action: Type.Literal('ModifyVerifiedAccessEndpoint'),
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
    '/#Action=ModifyVerifiedAccessEndpoint',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyVerifiedAccessEndpoint'),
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
