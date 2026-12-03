import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AuditLogWithCursorSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const organizationsHandler = new Hono().get(
  '/organizations/:orgId/audit-logs',
  describeRoute({
    summary: 'List organization audit logs',
    description:
      'Retrieve audit logs for a specific organization with optional filtering and pagination.\n',
    operationId: 'list-organization-audit-logs',
    tags: ['Audit Logs'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AuditLogWithCursorSchema))),
          },
        },
      },
      '400': _400BadRequestResponse,
      '401': _401UnauthorizedResponse,
      '403': _403ForbiddenResponse,
      '404': _404NotFoundResponse,
      '406': _406NotAcceptableResponse,
      '410': _410GoneResponse,
      '429': _429RateLimitResponse,
      '500': _500InternalServerErrorResponse,
      '503': _503ServiceUnavailableResponse,
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ orgId: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        startTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2023-01-01T00:00:00Z'] }),
        ),
        endTime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ jsonSchemaExamples: ['2023-12-31T23:59:59Z'] }),
        ),
        cursor: Schema.optionalKey(Schema.String),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
          .annotate({ description: 'Defaults to 20' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
