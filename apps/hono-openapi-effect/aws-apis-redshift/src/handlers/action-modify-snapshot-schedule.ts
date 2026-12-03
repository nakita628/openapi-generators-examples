import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  StringSchema,
  SnapshotScheduleNotFoundFaultSchema,
  InvalidScheduleFaultSchema,
  SnapshotScheduleSchema,
  SnapshotScheduleUpdateInProgressFaultSchema,
} from '../components'

export const actionModifySnapshotScheduleHandler = new Hono()
  .get(
    '/#Action=ModifySnapshotSchedule',
    describeRoute({
      operationId: 'GET_ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SnapshotScheduleSchema)) },
          },
        },
        '480': {
          description: 'InvalidScheduleFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidScheduleFaultSchema)) },
          },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SnapshotScheduleUpdateInProgressFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SnapshotScheduleUpdateInProgressFaultSchema),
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
          ScheduleIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          ScheduleDefinitions: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
          Action: Schema.Literal('ModifySnapshotSchedule'),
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
    '/#Action=ModifySnapshotSchedule',
    describeRoute({
      operationId: 'POST_ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SnapshotScheduleSchema)) },
          },
        },
        '480': {
          description: 'InvalidScheduleFault',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidScheduleFaultSchema)) },
          },
        },
        '481': {
          description: 'SnapshotScheduleNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SnapshotScheduleNotFoundFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SnapshotScheduleUpdateInProgressFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SnapshotScheduleUpdateInProgressFaultSchema),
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
          Action: Schema.Literal('ModifySnapshotSchedule'),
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
