import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSpecificationSchema, IpAddressSchema } from '../components'

export const actionCreateNetworkInsightsPathHandler = new Hono()
  .get(
    '/#Action=CreateNetworkInsightsPath',
    tbValidator(
      'query',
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
    '/#Action=CreateNetworkInsightsPath',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateNetworkInsightsPath'),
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
