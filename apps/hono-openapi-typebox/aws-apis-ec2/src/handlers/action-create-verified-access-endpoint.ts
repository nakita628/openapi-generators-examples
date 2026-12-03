import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSpecificationSchema,
  SecurityGroupIdSchema,
  CreateVerifiedAccessEndpointResultSchema,
  VerifiedAccessEndpointProtocolSchema,
  LoadBalancerArnSchema,
  CreateVerifiedAccessEndpointSubnetIdListSchema,
  NetworkInterfaceIdSchema,
} from '../components'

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

export const actionCreateVerifiedAccessEndpointHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'GET_CreateVerifiedAccessEndpoint',
      description:
        'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateVerifiedAccessEndpointResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    '/#Action=CreateVerifiedAccessEndpoint',
    describeRoute({
      operationId: 'POST_CreateVerifiedAccessEndpoint',
      description:
        'An Amazon Web Services Verified Access endpoint is where you define your application along with an optional endpoint-level access policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateVerifiedAccessEndpointResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateVerifiedAccessEndpoint'),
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
