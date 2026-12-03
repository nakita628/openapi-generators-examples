import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  QueryInputSchemaSchema,
  BadRequestResponseResponse,
  NotFoundResponseResponse,
  ServerErrorResponseResponse,
} from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description:
      'This API queries the document at */data/system/main* by default (however, you can [configure OPA](https://www.openpolicyagent.org/docs/latest/configuration/) to use a different path to serve these queries). That document defines the response.\nFor example, use the following in `PUT /v1/policies/{path}`) to define a rule that will produce a value for the */data/system/main* document:\n\n  ```yaml\n  package system\n  main = msg {\n    msg := sprintf("hello, %v", input.user)\n  }\n  ```\n\nThe server will return a *not found* (404) response if */data/system/main* is undefined.',
    operationId: 'postSimpleQuery',
    responses: {
      '200': { description: 'Success' },
      '400': BadRequestResponseResponse,
      '404': NotFoundResponseResponse,
      '500': ServerErrorResponseResponse,
    },
    summary: 'Execute a simple query',
    tags: ['Query API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(QueryInputSchemaSchema)),
  (c) => { throw new Error('Not implemented') },
)
