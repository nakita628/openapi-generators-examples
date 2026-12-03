import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NotAcceptableResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const dagSourcesHandler = new Hono().get(
  '/dagSources/:file_token',
  describeRoute({
    description: 'Get a source code using file token.\n',
    operationId: 'get_dag_source',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ content: Schema.optionalKey(Schema.String) }),
              ),
            ),
          },
          'plain/text': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
        description: 'Success.',
      },
      '401': UnauthenticatedResponse,
      '403': PermissionDeniedResponse,
      '404': NotFoundResponse,
      '406': NotAcceptableResponse,
    },
    summary: 'Get a source code',
    tags: ['DAG'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
