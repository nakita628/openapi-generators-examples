import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const constantsHandler = new Hono().get(
  '/constants/:resource',
  describeRoute({
    operationId: 'get_constants_by_resource',
    summary: 'GET /constants',
    description: 'Get static game data mirrored from the dotaconstants repository.',
    tags: ['constants'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Record(Schema.String, Schema.Unknown),
                    Schema.Array(
                      Schema.Union([
                        Schema.Record(Schema.String, Schema.Unknown),
                        Schema.Number.check(Schema.isInt()),
                      ]),
                    ),
                  ]),
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
