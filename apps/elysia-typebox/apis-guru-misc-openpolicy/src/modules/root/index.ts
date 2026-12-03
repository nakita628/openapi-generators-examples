import { Elysia, t } from 'elysia'
import { _400Schema, _404Schema, QueryInputSchemaSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ _400: _400Schema, _404: _404Schema, QueryInputSchema: QueryInputSchemaSchema })
  .post('/', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RootModel.postSimpleQueryQuery,
    body: 'QueryInputSchema',
    response: { 200: t.Void(), 400: '_400', 404: '_404', 500: '_400' },
    detail: {
      tags: ['Query API'],
      summary: 'Execute a simple query',
      description:
        'This API queries the document at */data/system/main* by default (however, you can [configure OPA](https://www.openpolicyagent.org/docs/latest/configuration/) to use a different path to serve these queries). That document defines the response.\nFor example, use the following in `PUT /v1/policies/{path}`) to define a rule that will produce a value for the */data/system/main* document:\n\n  ```yaml\n  package system\n  main = msg {\n    msg := sprintf("hello, %v", input.user)\n  }\n  ```\n\nThe server will return a *not found* (404) response if */data/system/main* is undefined.',
      operationId: 'postSimpleQuery',
    },
  })
