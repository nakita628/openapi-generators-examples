import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const anythingHandler = new Hono()
  .get(
    '/anything/headers',
    describeRoute({
      operationId: 'headers_standard',
      summary: 'Standard (no style)',
      description:
        'Support and handling of header parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#parameterObject)',
      tags: ['Header'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/headers/simple',
    describeRoute({
      operationId: 'headers_simple_nonExploded',
      summary: 'Simple (non-exploded)',
      description:
        'Support and handling of header parameters with `style: simple` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Header'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/headers/simple',
    describeRoute({
      operationId: 'headers_simple_exploded',
      summary: 'Simple (exploded)',
      description:
        'Support and handling of header parameters with `style: simple` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Header'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/:primitive/:array/:object',
    describeRoute({
      operationId: 'paths_standard',
      summary: 'Standard (no style)',
      description:
        'Support and handling of path parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#parameterObject)',
      tags: ['Path'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/matrix/:primitive/:array/:object',
    describeRoute({
      operationId: 'paths_matrix_nonExploded',
      summary: 'Matrix (non-exploded)',
      description:
        'Support and handling of path parameters with `style: matrix` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Path'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/matrix/:primitive/:array/:object',
    describeRoute({
      operationId: 'paths_matrix_exploded',
      summary: 'Matrix (exploded)',
      description:
        'Support and handling of path parameters with `style: matrix` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Path'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/label/:primitive/:array/:object',
    describeRoute({
      operationId: 'paths_label_nonExploded',
      summary: 'Label (non-exploded)',
      description:
        'Support and handling of path parameters with `style: label` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Path'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/label/:primitive/:array/:object',
    describeRoute({
      operationId: 'paths_label_exploded',
      summary: 'Label (exploded)',
      description:
        'Support and handling of cookie parameters with `style: label` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Path'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/path/simple/:primitive/:array/:object',
    describeRoute({
      operationId: 'paths_simple_nonExploded',
      summary: 'Simple (non-exploded)',
      description:
        'Support and handling of path parameters with `style: simple` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Path'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/path/simple/:primitive/:array/:object',
    describeRoute({
      operationId: 'paths_simple_exploded',
      summary: 'Simple (exploded)',
      description:
        'Support and handling of path parameters with `style: simple` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Path'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.String,
          array: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          object: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(Schema.String),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query',
    describeRoute({
      operationId: 'query_standard',
      summary: 'Standard (no style)',
      description:
        'Support and handling of query parameters without `style` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#parameter-object)\n\n* [3.1.0 Parameter Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#parameterObject)',
      tags: ['Query'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/form',
    describeRoute({
      operationId: 'query_form_nonExploded',
      summary: 'Form (non-exploded)',
      description:
        'Support and handling of query parameters with `style: form` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Query'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/query/form',
    describeRoute({
      operationId: 'query_form_exploded',
      summary: 'Form (exploded)',
      description:
        'Support and handling of cookie parameters with `style: form` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Query'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(Schema.String),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/spaceDelimited',
    describeRoute({
      operationId: 'query_spaceDelimited_nonExploded',
      summary: 'spaceDelimited (non-exploded)',
      description:
        'Support and handling of cookie parameters with `style: spaceDelimited` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Query'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/pipeDelimited',
    describeRoute({
      operationId: 'query_pipeDelimited_nonExploded',
      summary: 'pipeDelimited (non-exploded)',
      description:
        'Support and handling of cookie parameters with `style: pipeDelimited` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Query'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/query/deepObject',
    describeRoute({
      operationId: 'query_deepObject_nonExploded',
      summary: 'deepObject (exploded)',
      description:
        'Support and handling of cookie parameters with `style: deepObject` and `explode: true` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n* [3.1.0 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#style-values)',
      tags: ['Query'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data',
    describeRoute({
      operationId: 'formData_standard',
      summary: 'Standard (no encoding)',
      description:
        'Support and handling of a `multipart/form-data` request body without `encoding` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      tags: ['multipart/form-data Encoding'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({ description: 'A standard primitive.' }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A standard array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A standard object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/form-data/form',
    describeRoute({
      operationId: 'form_data_form_exploded',
      summary: 'Form (exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: form` and `explode: true`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      tags: ['multipart/form-data Encoding'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({ description: 'A `form` style, exploded primitive.' }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `form` style, exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A `form` style, exploded object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/form',
    describeRoute({
      operationId: 'formData_form_nonExploded',
      summary: 'Form (non-exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: form` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      tags: ['multipart/form-data Encoding'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({ description: 'A `form` style, non-exploded primitive.' }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `form` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A `form` style, non-exploded object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/spaceDelimited',
    describeRoute({
      operationId: 'formData_spaceDelimited_nonExploded',
      summary: 'spaceDelimited (non-exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: spaceDelimited` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      tags: ['multipart/form-data Encoding'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `spaceDelimited` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'A `spaceDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/form-data/pipeDelimited',
    describeRoute({
      operationId: 'form_data_pipeDelimited_nonExploded',
      summary: 'pipeDelimited (non-exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: pipeDelimited` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      tags: ['multipart/form-data Encoding'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `pipeDelimited` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({
              description:
                'A `pipeDelimited` style, non-exploded object.\n\n>⚠️ This is currently unsupported.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/anything/form-data/deepObject',
    describeRoute({
      operationId: 'form_data_deepObject_exploded',
      summary: 'deepObject (exploded)',
      description:
        'Support and handling of a `multipart/form-data` request body with `encoding` serialization of `style: deepObject` and `explode: false`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#encodingObject)\n\n* [3.1.0 Encoding Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#encodingObject)',
      tags: ['multipart/form-data Encoding'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primitive: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A `deepObject` style, non-exploded primitive.',
            }),
          ),
          array: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'A `deepObject` style, non-exploded array.' }),
          ),
          object: Schema.optionalKey(
            Schema.Struct({
              foo: Schema.optionalKey(Schema.String),
              bar: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'A `deepObject` style, non-exploded object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
