import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSchema, HttpCodeSchema, GrpcCodeSchema } from '../components'

export const actionCreateTargetGroupHandler = new Hono()
  .get(
    '/#Action=CreateTargetGroup',
    tbValidator(
      'query',
      Type.Object({
        Name: Type.String(),
        Protocol: Type.Optional(
          Type.Union([
            Type.Literal('HTTP'),
            Type.Literal('HTTPS'),
            Type.Literal('TCP'),
            Type.Literal('TLS'),
            Type.Literal('UDP'),
            Type.Literal('TCP_UDP'),
            Type.Literal('GENEVE'),
          ]),
        ),
        ProtocolVersion: Type.Optional(Type.String()),
        Port: Type.Optional(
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
        ),
        VpcId: Type.Optional(Type.String()),
        HealthCheckProtocol: Type.Optional(
          Type.Union([
            Type.Literal('HTTP'),
            Type.Literal('HTTPS'),
            Type.Literal('TCP'),
            Type.Literal('TLS'),
            Type.Literal('UDP'),
            Type.Literal('TCP_UDP'),
            Type.Literal('GENEVE'),
          ]),
        ),
        HealthCheckPort: Type.Optional(Type.String()),
        HealthCheckEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        HealthCheckPath: Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        HealthCheckIntervalSeconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        HealthCheckTimeoutSeconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2,
                () => 'must be >= 2',
              ),
              (value) => Number(value) <= 120,
              () => 'must be <= 120',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        HealthyThresholdCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2,
                () => 'must be >= 2',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        UnhealthyThresholdCount: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2,
                () => 'must be >= 2',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Matcher: Type.Optional(
          Type.Object(
            {
              HttpCode: Type.Optional(
                Type.Intersect([
                  HttpCodeSchema,
                  Type.Any({
                    description:
                      '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
                  }),
                ]),
              ),
              GrpcCode: Type.Optional(
                Type.Intersect([
                  GrpcCodeSchema,
                  Type.Any({
                    description:
                      'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
            },
          ),
        ),
        TargetType: Type.Optional(
          Type.Union([
            Type.Literal('instance'),
            Type.Literal('ip'),
            Type.Literal('lambda'),
            Type.Literal('alb'),
          ]),
        ),
        Tags: Type.Optional(Type.Array(TagSchema, { minItems: 1 })),
        IpAddressType: Type.Optional(Type.Union([Type.Literal('ipv4'), Type.Literal('ipv6')])),
        Action: Type.Literal('CreateTargetGroup'),
        Version: Type.Literal('2015-12-01'),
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
    '/#Action=CreateTargetGroup',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateTargetGroup'),
        Version: Type.Literal('2015-12-01'),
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
