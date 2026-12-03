import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  UserSchema,
  ForbiddenResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  RateLimitedResponse,
} from '../components'

export const userHandler = new Hono().get(
  '/user/list',
  describeRoute({
    operationId: 'userList',
    summary: 'List users (admin only)',
    responses: {
      '200': {
        description: 'User list (sensitive columns are never returned)',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
          },
        },
      },
      '403': ForbiddenResponse,
      '405': MethodNotAllowedResponse,
      '429': RateLimitedResponse,
      '500': InternalErrorResponse,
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(500),
            ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
