import { Elysia } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .get('/anything/headers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AnythingModel.headers_standardHeaders,
    detail: {
      tags: ['Header'],
      summary: 'Standard (no style)',
      description:
        'Support and handling of header parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#parameterObject)',
      operationId: 'headers_standard',
    },
  })
  .get('/anything/headers/simple', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AnythingModel.headers_simple_nonExplodedHeaders,
    detail: {
      tags: ['Header'],
      summary: 'Simple (non-exploded)',
      description:
        'Support and handling of header parameters with `style: simple` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'headers_simple_nonExploded',
    },
  })
  .post('/anything/headers/simple', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AnythingModel.headers_simple_explodedHeaders,
    detail: {
      tags: ['Header'],
      summary: 'Simple (exploded)',
      description:
        'Support and handling of header parameters with `style: simple` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'headers_simple_exploded',
    },
  })
  .get('/anything/path/:primitive/:array/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.paths_standardParams,
    detail: {
      tags: ['Path'],
      summary: 'Standard (no style)',
      description:
        'Support and handling of path parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#parameterObject)',
      operationId: 'paths_standard',
    },
  })
  .get('/anything/path/matrix/:primitive/:array/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.paths_matrix_nonExplodedParams,
    detail: {
      tags: ['Path'],
      summary: 'Matrix (non-exploded)',
      description:
        'Support and handling of path parameters with `style: matrix` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'paths_matrix_nonExploded',
    },
  })
  .post('/anything/path/matrix/:primitive/:array/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.paths_matrix_explodedParams,
    detail: {
      tags: ['Path'],
      summary: 'Matrix (exploded)',
      description:
        'Support and handling of path parameters with `style: matrix` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'paths_matrix_exploded',
    },
  })
  .get('/anything/path/label/:primitive/:array/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.paths_label_nonExplodedParams,
    detail: {
      tags: ['Path'],
      summary: 'Label (non-exploded)',
      description:
        'Support and handling of path parameters with `style: label` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'paths_label_nonExploded',
    },
  })
  .post('/anything/path/label/:primitive/:array/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.paths_label_explodedParams,
    detail: {
      tags: ['Path'],
      summary: 'Label (exploded)',
      description:
        'Support and handling of cookie parameters with `style: label` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'paths_label_exploded',
    },
  })
  .get('/anything/path/simple/:primitive/:array/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.paths_simple_nonExplodedParams,
    detail: {
      tags: ['Path'],
      summary: 'Simple (non-exploded)',
      description:
        'Support and handling of path parameters with `style: simple` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'paths_simple_nonExploded',
    },
  })
  .post('/anything/path/simple/:primitive/:array/:object', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnythingModel.paths_simple_explodedParams,
    detail: {
      tags: ['Path'],
      summary: 'Simple (exploded)',
      description:
        'Support and handling of path parameters with `style: simple` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'paths_simple_exploded',
    },
  })
  .get('/anything/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.query_standardQuery,
    detail: {
      tags: ['Query'],
      summary: 'Standard (no style)',
      description:
        'Support and handling of query parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#parameterObject)',
      operationId: 'query_standard',
    },
  })
  .get('/anything/query/form', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.query_form_nonExplodedQuery,
    detail: {
      tags: ['Query'],
      summary: 'Form (non-exploded)',
      description:
        'Support and handling of query parameters with `style: form` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'query_form_nonExploded',
    },
  })
  .post('/anything/query/form', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.query_form_explodedQuery,
    detail: {
      tags: ['Query'],
      summary: 'Form (exploded)',
      description:
        'Support and handling of cookie parameters with `style: form` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'query_form_exploded',
    },
  })
  .get('/anything/query/spaceDelimited', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.query_spaceDelimited_nonExplodedQuery,
    detail: {
      tags: ['Query'],
      summary: 'spaceDelimited (non-exploded)',
      description:
        'Support and handling of cookie parameters with `style: spaceDelimited` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'query_spaceDelimited_nonExploded',
    },
  })
  .get('/anything/query/pipeDelimited', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.query_pipeDelimited_nonExplodedQuery,
    detail: {
      tags: ['Query'],
      summary: 'pipeDelimited (non-exploded)',
      description:
        'Support and handling of cookie parameters with `style: pipeDelimited` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'query_pipeDelimited_nonExploded',
    },
  })
  .get('/anything/query/deepObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.query_deepObject_nonExplodedQuery,
    detail: {
      tags: ['Query'],
      summary: 'deepObject (exploded)',
      description:
        'Support and handling of cookie parameters with `style: deepObject` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      operationId: 'query_deepObject_nonExploded',
    },
  })
  .post('/anything/form-data', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.formData_standardBody,
    detail: {
      tags: ['multipart/form-data Encoding'],
      summary: 'Standard (no encoding)',
      description:
        'Support and handling of a `multipart/form-data` request body without `encoding` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      operationId: 'formData_standard',
    },
  })
  .put('/anything/form-data/form', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.form_data_form_explodedBody,
    detail: {
      tags: ['multipart/form-data Encoding'],
      summary: 'Form (exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: form` and `explode: true`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      operationId: 'form_data_form_exploded',
    },
  })
  .post('/anything/form-data/form', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.formData_form_nonExplodedBody,
    detail: {
      tags: ['multipart/form-data Encoding'],
      summary: 'Form (non-exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: form` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      operationId: 'formData_form_nonExploded',
    },
  })
  .post('/anything/form-data/spaceDelimited', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.formData_spaceDelimited_nonExplodedBody,
    detail: {
      tags: ['multipart/form-data Encoding'],
      summary: 'spaceDelimited (non-exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: spaceDelimited` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      operationId: 'formData_spaceDelimited_nonExploded',
    },
  })
  .post('/anything/form-data/pipeDelimited', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.form_data_pipeDelimited_nonExplodedBody,
    detail: {
      tags: ['multipart/form-data Encoding'],
      summary: 'pipeDelimited (non-exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: pipeDelimited` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      operationId: 'form_data_pipeDelimited_nonExploded',
    },
  })
  .get('/anything/form-data/deepObject', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.form_data_deepObject_explodedBody,
    detail: {
      tags: ['multipart/form-data Encoding'],
      summary: 'deepObject (exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: deepObject` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      operationId: 'form_data_deepObject_exploded',
    },
  })
