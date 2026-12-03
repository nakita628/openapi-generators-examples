import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { OpenFlowSchema } from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows/hub/list',
    describeRoute({
      summary: 'list all hub flows',
      operationId: 'listHubFlows',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'hub flows list',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    flows: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.Number,
                          flow_id: Schema.Number,
                          summary: Schema.String,
                          apps: Schema.Array(Schema.String),
                          approved: Schema.Boolean,
                          votes: Schema.Number,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/hub/get/:id',
    describeRoute({
      summary: 'get hub flow by id',
      operationId: 'getHubFlowById',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ flow: Schema.optionalKey(OpenFlowSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
