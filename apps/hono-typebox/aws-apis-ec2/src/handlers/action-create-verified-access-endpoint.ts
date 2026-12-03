import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSpecificationSchema,
  SecurityGroupIdSchema,
  VerifiedAccessEndpointProtocolSchema,
  LoadBalancerArnSchema,
  CreateVerifiedAccessEndpointSubnetIdListSchema,
  NetworkInterfaceIdSchema,
} from '../components'

export const actionCreateVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessEndpoint',
    tbValidator(
      'query',
      Type.Object({
        VerifiedAccessGroupId: Type.String(),
        EndpointType: Type.Union([
          Type.Literal('load-balancer'),
          Type.Literal('network-interface'),
        ]),
        AttachmentType: Type.Literal('vpc'),
        DomainCertificateArn: Type.String(),
        ApplicationDomain: Type.String(),
        EndpointDomainPrefix: Type.String(),
        SecurityGroupId: Type.Optional(
          Type.Array(Type.Intersect([SecurityGroupIdSchema, Type.Any()])),
        ),
        LoadBalancerOptions: Type.Optional(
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
              LoadBalancerArn: Type.Optional(
                Type.Intersect([
                  LoadBalancerArnSchema,
                  Type.Any({ description: 'The ARN of the load balancer.' }),
                ]),
              ),
              SubnetIds: Type.Optional(
                Type.Intersect([
                  CreateVerifiedAccessEndpointSubnetIdListSchema,
                  Type.Any({ description: 'The IDs of the subnets.' }),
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
              NetworkInterfaceId: Type.Optional(
                Type.Intersect([
                  NetworkInterfaceIdSchema,
                  Type.Any({ description: 'The ID of the network interface.' }),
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
            { description: 'Options for a network interface-type endpoint.' },
          ),
        ),
        Description: Type.Optional(Type.String()),
        PolicyDocument: Type.Optional(Type.String()),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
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
        Action: Type.Literal('CreateVerifiedAccessEndpoint'),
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
    '/#Action=CreateVerifiedAccessEndpoint',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateVerifiedAccessEndpoint'),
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
