import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UnsupportedOperationFaultSchema,
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  ClusterSubnetGroupNotFoundFaultSchema,
  UnauthorizedOperationSchema,
  EndpointAccessSchema,
  AccessToClusterDeniedFaultSchema,
  EndpointsPerClusterLimitExceededFaultSchema,
  EndpointsPerAuthorizationLimitExceededFaultSchema,
  EndpointAlreadyExistsFaultSchema,
} from '../components'

export const actionCreateEndpointAccessHandler = new Hono()
  .get(
    '/#Action=CreateEndpointAccess',
    describeRoute({
      operationId: 'GET_CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EndpointAccessSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'AccessToClusterDeniedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessToClusterDeniedFaultSchema)),
            },
          },
        },
        '482': {
          description: 'EndpointsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(EndpointsPerClusterLimitExceededFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'EndpointsPerAuthorizationLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(EndpointsPerAuthorizationLimitExceededFaultSchema),
              ),
            },
          },
        },
        '484': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema),
              ),
            },
          },
        },
        '485': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'EndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '487': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '489': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClusterIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          ResourceOwner: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ),
          ),
          EndpointName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          SubnetGroupName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          VpcSecurityGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  (() => {
                    const M0 = StringSchema
                    const M1 = Schema.Unknown
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            ),
          ),
          Action: Schema.Literal('CreateEndpointAccess'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateEndpointAccess',
    describeRoute({
      operationId: 'POST_CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EndpointAccessSchema)) },
          },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'AccessToClusterDeniedFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AccessToClusterDeniedFaultSchema)),
            },
          },
        },
        '482': {
          description: 'EndpointsPerClusterLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(EndpointsPerClusterLimitExceededFaultSchema),
              ),
            },
          },
        },
        '483': {
          description: 'EndpointsPerAuthorizationLimitExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(EndpointsPerAuthorizationLimitExceededFaultSchema),
              ),
            },
          },
        },
        '484': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema),
              ),
            },
          },
        },
        '485': {
          description: 'ClusterSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClusterSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '486': {
          description: 'EndpointAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointAlreadyExistsFaultSchema)),
            },
          },
        },
        '487': {
          description: 'UnsupportedOperationFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationFaultSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '489': {
          description: 'UnauthorizedOperation',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(UnauthorizedOperationSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateEndpointAccess'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
