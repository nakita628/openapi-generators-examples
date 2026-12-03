import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.partial(v.object({ content: v.string() }))) },
          'plain/text': { schema: resolver(v.string()) },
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
  validator('param', v.object({ file_token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
