import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  TooManyTagsExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  TooManyTargetGroupsExceptionSchema,
  CreateTargetGroupOutputSchema,
  HttpCodeSchema,
  GrpcCodeSchema,
  DuplicateTargetGroupNameExceptionSchema,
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

export const actionCreateTargetGroupHandler = new Hono()
  .get(
    '/#Action=CreateTargetGroup',
    describeRoute({
      operationId: 'GET_CreateTargetGroup',
      description:
        '<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateTargetGroupOutputSchema)) },
          },
        },
        '480': {
          description: 'DuplicateTargetGroupNameException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DuplicateTargetGroupNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyTargetGroupsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    '/#Action=CreateTargetGroup',
    describeRoute({
      operationId: 'POST_CreateTargetGroup',
      description:
        '<p>Creates a target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html">Target groups for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html">Target groups for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html">Target groups for your Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple target groups with the same settings, each call succeeds.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateTargetGroupOutputSchema)) },
          },
        },
        '480': {
          description: 'DuplicateTargetGroupNameException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DuplicateTargetGroupNameExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyTargetGroupsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyTargetGroupsExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidConfigurationRequestException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidConfigurationRequestExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'TooManyTagsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateTargetGroup'),
          Version: Type.Literal('2015-12-01'),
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
