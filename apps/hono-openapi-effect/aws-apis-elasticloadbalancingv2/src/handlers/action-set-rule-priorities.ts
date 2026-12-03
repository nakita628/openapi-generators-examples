import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RuleNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PriorityInUseExceptionSchema,
  RuleArnSchema,
  SetRulePrioritiesOutputSchema,
} from '../components'

export const actionSetRulePrioritiesHandler = new Hono()
  .get(
    '/#Action=SetRulePriorities',
    describeRoute({
      operationId: 'GET_SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SetRulePrioritiesOutputSchema)),
            },
          },
        },
        '480': {
          description: 'RuleNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'PriorityInUseException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PriorityInUseExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RulePriorities: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  RuleArn: Schema.optionalKey(
                    (() => {
                      const M0 = RuleArnSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The Amazon Resource Name (ARN) of the rule.',
                      })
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
                  Priority: Schema.optionalKey(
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
                      .check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(50000),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(Schema.Unknown.annotate({ description: 'The rule priority.' }))(
                            input,
                          ),
                        ),
                      ),
                  ),
                }).annotate({
                  description: 'Information about the priorities for the rules for a listener.',
                }),
              ),
            ),
          ),
          Action: Schema.Literal('SetRulePriorities'),
          Version: Schema.Literal('2015-12-01'),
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
    '/#Action=SetRulePriorities',
    describeRoute({
      operationId: 'POST_SetRulePriorities',
      description:
        '<p>Sets the priorities of the specified rules.</p> <p>You can reorder the rules as long as there are no priority conflicts in the new order. Any existing rules that you do not specify retain their current priority.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SetRulePrioritiesOutputSchema)),
            },
          },
        },
        '480': {
          description: 'RuleNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'PriorityInUseException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PriorityInUseExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetRulePriorities'),
          Version: Schema.Literal('2015-12-01'),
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
