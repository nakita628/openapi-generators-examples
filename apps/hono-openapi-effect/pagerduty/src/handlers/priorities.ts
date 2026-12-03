import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PrioritySchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  TooManyRequestsResponse,
  PaymentRequiredResponse,
  UnauthorizedResponse,
} from '../components'

export const prioritiesHandler = new Hono().get(
  '/priorities',
  describeRoute({
    tags: ['Priorities'],
    operationId: 'listPriorities',
    description:
      'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#priorities)\n\nScoped OAuth requires: `priorities.read`\n',
    summary: 'List priorities',
    responses: {
      '200': {
        description: 'A paginated array of priorities.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = PaginationSchema
                  const M1 = Schema.Struct({ priorities: Schema.Array(PrioritySchema) })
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
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  priorities: [
                    {
                      id: 'PSLWBL8',
                      type: 'priority',
                      summary: 'P1',
                      self: 'https://api.pagerduty.com/priorities/PSLWBL8',
                      name: 'P1',
                      description:
                        'Critical issue that warrants public notification and liaison with executive teams',
                    },
                    {
                      id: 'P53ZZH5',
                      type: 'priority',
                      summary: 'P2',
                      self: 'https://api.pagerduty.com/priorities/P53ZZH5',
                      name: 'P2',
                      description:
                        "Critical system issue actively impacting many customers' ability to use the product",
                    },
                    {
                      id: 'PGE9YCZ',
                      type: 'priority',
                      summary: 'P3',
                      self: 'https://api.pagerduty.com/priorities/PGE9YCZ',
                      name: 'P3',
                      description:
                        'Stability or minor customer-impacting issues that require immediate attention from service owners',
                    },
                    {
                      id: 'PVJPWYW',
                      type: 'priority',
                      summary: 'P4',
                      self: 'https://api.pagerduty.com/priorities/PVJPWYW',
                      name: 'P4',
                      description:
                        'Minor issues requiring action, but not affecting customer ability to use the product',
                    },
                    {
                      id: 'P81SUUT',
                      type: 'priority',
                      summary: 'P5',
                      self: 'https://api.pagerduty.com/priorities/P81SUUT',
                      name: 'P5',
                      description:
                        'Cosmetic issues or bugs, not affecting customer ability to use the product',
                    },
                  ],
                  limit: 25,
                  offset: 0,
                  more: false,
                  total: null,
                },
              },
            },
          },
        },
      },
      '400': ArgumentErrorResponse,
      '401': UnauthorizedResponse,
      '402': PaymentRequiredResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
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
        offset: Schema.optionalKey(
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
        total: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('application/vnd.pagerduty+json;version=2'),
          ),
        ),
        'content-type': Schema.Literal('application/json').pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
