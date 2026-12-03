import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ClusterNotFoundFaultSchema,
  InvalidClusterSecurityGroupStateFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  UnauthorizedOperationSchema,
  EndpointAccessSchema,
  InvalidEndpointStateFaultSchema,
  EndpointNotFoundFaultSchema,
} from '../components'

export const actionModifyEndpointAccessHandler = new Hono()
  .get(
    '/#Action=ModifyEndpointAccess',
    describeRoute({
      operationId: 'GET_ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EndpointAccessSchema)) },
          },
        },
        '480': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'InvalidEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidEndpointStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '485': {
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
          EndpointName: Schema.String.check(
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
          Action: Schema.Literal('ModifyEndpointAccess'),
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
    '/#Action=ModifyEndpointAccess',
    describeRoute({
      operationId: 'POST_ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(EndpointAccessSchema)) },
          },
        },
        '480': {
          description: 'InvalidClusterSecurityGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidClusterSecurityGroupStateFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'ClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'InvalidEndpointStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidEndpointStateFaultSchema)),
            },
          },
        },
        '483': {
          description: 'EndpointNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointNotFoundFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidClusterStateFaultSchema)),
            },
          },
        },
        '485': {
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
          Action: Schema.Literal('ModifyEndpointAccess'),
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
