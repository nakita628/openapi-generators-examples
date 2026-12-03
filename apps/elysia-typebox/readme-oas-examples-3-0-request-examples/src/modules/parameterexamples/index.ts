import { Elysia, t } from 'elysia'
import { UserSchema } from '../../components/schemas'
import { ParameterexamplesModel } from './model'

export const parameterexamples = new Elysia()
  .model({ User: UserSchema })
  .get('/parameterExamples/:param1/:param2', ({ params }) => { throw new Error('Not implemented') }, {
    params: ParameterexamplesModel.getParameterExamplesByParam1ByParam2Params,
    response: { 200: 'User', 400: t.Void(), default: 'User' },
    detail: {
      tags: ['Multiple examples'],
      summary: 'Within `examples` (parameters)',
      description:
        'This operation has several parameters with examples alongside separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'getParameterExamplesByParam1ByParam2',
    },
  })
  .put('/parameterExamples/:param1/:param2', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ParameterexamplesModel.putParameterExamplesByParam1ByParam2Params,
    body: 'User',
    response: { 200: 'User' },
    detail: {
      tags: ['Single example'],
      summary: 'Within `example`',
      description:
        'This operation has a param example and `requestBody` with separately maintained example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'putParameterExamplesByParam1ByParam2',
    },
  })
  .patch('/parameterExamples/:param1/:param2', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ParameterexamplesModel.patchParameterExamplesByParam1ByParam2Params,
    query: ParameterexamplesModel.patchParameterExamplesByParam1ByParam2Query,
    headers: ParameterexamplesModel.patchParameterExamplesByParam1ByParam2Headers,
    body: 'User',
    response: { 200: 'User', 400: t.Void(), default: 'User' },
    detail: {
      tags: ['Multiple examples'],
      summary: 'Within `examples` (mixed)',
      description:
        'This operation has parameter and body examples alongside separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
      operationId: 'patchParameterExamplesByParam1ByParam2',
    },
  })
