import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TagSchema,
  ReservedDBInstancesOfferingNotFoundFaultSchema,
  PurchaseReservedDBInstancesOfferingResultSchema,
  ReservedDBInstanceAlreadyExistsFaultSchema,
  ReservedDBInstanceQuotaExceededFaultSchema,
} from '../components'

export const actionPurchaseReservedDbInstancesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedDBInstancesOffering',
    describeRoute({
      operationId: 'GET_PurchaseReservedDBInstancesOffering',
      description: 'Purchases a reserved DB instance offering.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(PurchaseReservedDBInstancesOfferingResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedDBInstancesOfferingNotFoundFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'ReservedDBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedDBInstanceAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'ReservedDBInstanceQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedDBInstanceQuotaExceededFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedDBInstancesOfferingId: Schema.String,
          ReservedDBInstanceId: Schema.optionalKey(Schema.String),
          DBInstanceCount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          Tags: Schema.optionalKey(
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
                    const M0 = TagSchema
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
            ).annotate({
              description:
                'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            }),
          ),
          Action: Schema.Literal('PurchaseReservedDBInstancesOffering'),
          Version: Schema.Literal('2014-10-31'),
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
    '/#Action=PurchaseReservedDBInstancesOffering',
    describeRoute({
      operationId: 'POST_PurchaseReservedDBInstancesOffering',
      description: 'Purchases a reserved DB instance offering.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(PurchaseReservedDBInstancesOfferingResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ReservedDBInstancesOfferingNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedDBInstancesOfferingNotFoundFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'ReservedDBInstanceAlreadyExistsFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedDBInstanceAlreadyExistsFaultSchema),
              ),
            },
          },
        },
        '482': {
          description: 'ReservedDBInstanceQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReservedDBInstanceQuotaExceededFaultSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PurchaseReservedDBInstancesOffering'),
          Version: Schema.Literal('2014-10-31'),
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
