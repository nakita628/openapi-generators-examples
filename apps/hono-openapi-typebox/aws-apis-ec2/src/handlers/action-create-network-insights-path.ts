import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSpecificationSchema,
  CreateNetworkInsightsPathResultSchema,
  IpAddressSchema,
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

export const actionCreateNetworkInsightsPathHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsPath',
    describeRoute({
      operationId: 'GET_CreateNetworkInsightsPath',
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateNetworkInsightsPathResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          SourceIp: Type.Optional(
            Type.String({ pattern: '^([0-9]{1,3}.){3}[0-9]{1,3}$', minLength: 0, maxLength: 15 }),
          ),
          DestinationIp: Type.Optional(
            Type.String({ pattern: '^([0-9]{1,3}.){3}[0-9]{1,3}$', minLength: 0, maxLength: 15 }),
          ),
          Source: Type.String(),
          Destination: Type.Optional(Type.String()),
          Protocol: Type.Union([Type.Literal('tcp'), Type.Literal('udp')]),
          DestinationPort: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 65535,
                () => 'must be <= 65535',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          ClientToken: Type.String(),
          FilterAtSource: Type.Optional(
            Type.Object(
              {
                SourceAddress: Type.Optional(
                  Type.Intersect([
                    IpAddressSchema,
                    Type.Any({ description: 'The source IPv4 address.' }),
                  ]),
                ),
                SourcePortRange: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        FromPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The first port in the range.' }),
                          ]),
                        ),
                        ToPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The last port in the range.' }),
                          ]),
                        ),
                      },
                      { description: 'Describes a port range.' },
                    ),
                    Type.Any({ description: 'The source port range.' }),
                  ]),
                ),
                DestinationAddress: Type.Optional(
                  Type.Intersect([
                    IpAddressSchema,
                    Type.Any({ description: 'The destination IPv4 address.' }),
                  ]),
                ),
                DestinationPortRange: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        FromPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The first port in the range.' }),
                          ]),
                        ),
                        ToPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The last port in the range.' }),
                          ]),
                        ),
                      },
                      { description: 'Describes a port range.' },
                    ),
                    Type.Any({ description: 'The destination port range.' }),
                  ]),
                ),
              },
              {
                description:
                  'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
              },
            ),
          ),
          FilterAtDestination: Type.Optional(
            Type.Object(
              {
                SourceAddress: Type.Optional(
                  Type.Intersect([
                    IpAddressSchema,
                    Type.Any({ description: 'The source IPv4 address.' }),
                  ]),
                ),
                SourcePortRange: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        FromPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The first port in the range.' }),
                          ]),
                        ),
                        ToPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The last port in the range.' }),
                          ]),
                        ),
                      },
                      { description: 'Describes a port range.' },
                    ),
                    Type.Any({ description: 'The source port range.' }),
                  ]),
                ),
                DestinationAddress: Type.Optional(
                  Type.Intersect([
                    IpAddressSchema,
                    Type.Any({ description: 'The destination IPv4 address.' }),
                  ]),
                ),
                DestinationPortRange: Type.Optional(
                  Type.Intersect([
                    Type.Object(
                      {
                        FromPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The first port in the range.' }),
                          ]),
                        ),
                        ToPort: Type.Optional(
                          Type.Intersect([
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 65535,
                                () => 'must be <= 65535',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            Type.Any({ description: 'The last port in the range.' }),
                          ]),
                        ),
                      },
                      { description: 'Describes a port range.' },
                    ),
                    Type.Any({ description: 'The destination port range.' }),
                  ]),
                ),
              },
              {
                description:
                  'Describes a set of filters for a path analysis. Use path filters to scope the analysis when there can be multiple resulting paths.',
              },
            ),
          ),
          Action: Type.Literal('CreateNetworkInsightsPath'),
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
    '/#Action=CreateNetworkInsightsPath',
    describeRoute({
      operationId: 'POST_CreateNetworkInsightsPath',
      description:
        '<p>Creates a path to analyze for reachability.</p> <p>Reachability Analyzer enables you to analyze and debug network reachability between two resources in your virtual private cloud (VPC). For more information, see the <a href="https://docs.aws.amazon.com/vpc/latest/reachability/">Reachability Analyzer Guide</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CreateNetworkInsightsPathResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateNetworkInsightsPath'),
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
