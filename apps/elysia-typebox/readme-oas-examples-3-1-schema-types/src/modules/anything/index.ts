import { Elysia } from 'elysia'
import { CircularSchema, StringEnumSchema } from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({ Circular: CircularSchema, StringEnum: StringEnumSchema })
  .put('/anything/strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.string_formatSupportBody,
    detail: {
      tags: ['Strings'],
      summary: '`format` data types',
      description:
        'Handling of `format` data types on `type: string` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)',
      operationId: 'string_formatSupport',
    },
  })
  .post('/anything/strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.string_schemaSupportBody,
    detail: {
      tags: ['Strings'],
      summary: 'String support',
      description:
        'Support and handling of `type: string` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'string_schemaSupport',
    },
  })
  .post('/anything/strings/top-level-payloads', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.string_topLevelBody,
    detail: {
      tags: ['Strings'],
      summary: 'Top-level payloads',
      description:
        "Handling of a `requestBody` payload that's a single `type: string`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      operationId: 'string_topLevel',
    },
  })
  .patch('/anything/strings/top-level-payloads', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.string_topLevelJSONBody,
    detail: {
      tags: ['Strings'],
      summary: 'Top-level payloads (JSON)',
      description:
        "Handling of a `requestBody` payload that's a single `type: string` but `format: json`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      operationId: 'string_topLevelJSON',
    },
  })
  .put('/anything/numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.number_formatSupportBody,
    detail: {
      tags: ['Numbers'],
      summary: '`format` data types',
      description:
        'Handling `format` data types on `type: integer` and `type: number` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)',
      operationId: 'number_formatSupport',
    },
  })
  .post('/anything/numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.number_schemaSupportBody,
    detail: {
      tags: ['Numbers'],
      summary: 'Number support',
      description:
        'Support and handling of `type: integer` and `type: number` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'number_schemaSupport',
    },
  })
  .patch('/anything/numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.number_topLevelBody,
    detail: {
      tags: ['Numbers'],
      summary: 'Top-level payloads',
      description:
        "Handling of a `requestBody` payload that's a single `type: integer`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      operationId: 'number_topLevel',
    },
  })
  .post('/anything/booleans', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.boolean_schemaSupportBody,
    detail: {
      tags: ['Booleans'],
      summary: 'Boolean support',
      description:
        'Support and handling of `type: boolean` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'boolean_schemaSupport',
    },
  })
  .patch('/anything/booleans', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.boolean_topLevelBody,
    detail: {
      tags: ['Booleans'],
      summary: 'Top-level payloads',
      description:
        "Handling of a `requestBody` payload that's a single `type: boolean`.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      operationId: 'boolean_topLevel',
    },
  })
  .post('/anything/arrays', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.array_schemaSupportBody,
    detail: {
      tags: ['Arrays'],
      summary: 'Array support',
      description:
        'Support and handling of `type: array` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'array_schemaSupport',
    },
  })
  .post('/anything/arrays/top-level-payloads', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.array_topLevelObjectsBody,
    detail: {
      tags: ['Arrays'],
      summary: 'Top-level payloads (objects)',
      description:
        "Handling of a `requestBody` payload that's a `type: array` composed of objects.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      operationId: 'array_topLevelObjects',
    },
  })
  .patch('/anything/arrays/top-level-payloads', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.array_topLevelPrimitivesBody,
    detail: {
      tags: ['Arrays'],
      summary: 'Top-level payloads (primitives)',
      description:
        "Handling of a `requestBody` payload that's a `type: array` composed of primitives.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types)\n\n* [3.1.0 Data Types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#dataTypes)",
      operationId: 'array_topLevelPrimitives',
    },
  })
  .post('/anything/objects', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.object_schemaSupportBody,
    detail: {
      tags: ['Objects'],
      summary: 'Object support',
      description:
        'Support and handling of `type: object` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'object_schemaSupport',
    },
  })
  .post('/anything/null', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.null_schemaSupportBody,
    detail: {
      tags: ['Null'],
      summary: 'Null support',
      description:
        'Support and handling of `type: null` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'null_schemaSupport',
    },
  })
  .post('/anything/mixed', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.mixed_schemaSupportBody,
    detail: {
      tags: ['Mixed'],
      summary: 'Mixed support',
      description:
        'Support and handling of mixed `type: [...]` schemas.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'mixed_schemaSupport',
    },
  })
  .post('/anything/circular', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.circular_handlingBody,
    detail: {
      tags: ['Circular references'],
      summary: 'Nested circular $ref',
      description:
        'Handling of a nested `$ref` that recursively references itself.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#referenceObject)\n\n* [3.1.0 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#referenceObject)',
      operationId: 'circular_handling',
    },
  })
  .patch('/anything/circular', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Circular',
    detail: {
      tags: ['Circular references'],
      summary: 'Top-level circular $ref',
      description:
        'Handling of a top-level request body `$ref` that recursively references itself.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#referenceObject)\n\n* [3.1.0 Reference Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#referenceObject)',
      operationId: 'circular_topLevel',
    },
  })
  .post('/anything/raw_body/top-level-payloads', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.raw_body_topLevelBody,
    detail: {
      tags: ['ReadMe-flavors'],
      summary: 'Top-level RAW_BODY (string)',
      description:
        "This is a special value on ReadMe to denote a top level property. This can be done better using JSON Schema, but from ReadMe's dash, this is the only way to do it.\n\n<https://docs.readme.com/docs/raw-body-content>",
      operationId: 'raw_body_topLevel',
    },
  })
  .patch('/anything/raw_body/top-level-payloads', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.raw_body_topLevelJSONBody,
    detail: {
      tags: ['ReadMe-flavors'],
      summary: 'Top-level RAW_BODY (JSON)',
      description:
        "This is a special value on ReadMe to denote a top level property. This can be done better using JSON Schema, but from ReadMe's dash, this is the only way to do it.\n\n<https://docs.readme.com/docs/raw-body-content>",
      operationId: 'raw_body_topLevelJSON',
    },
  })
  .post('/anything/quirks', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.quirks_missingTypeBody,
    detail: {
      tags: ['Quirks'],
      summary: 'Missing schema type',
      description:
        'Handling cases for when `type` is missing from a schema.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'quirks_missingType',
    },
  })
  .put('/anything/quirks/polymorphism', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.quirks_entirelyIncompatibleAllOfBody,
    detail: {
      tags: ['Quirks'],
      summary: 'Incompatible allOf schemas on a root requestBody',
      description:
        "When an `allOf` sits at the top of a request body schema and it cannot be merged, we're unable to render out anything for an input because there's no usable schema for us.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)",
      operationId: 'quirks_entirelyIncompatibleAllOf',
    },
  })
  .post('/anything/quirks/polymorphism', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.quirks_incompatibleNestedAllOfBody,
    detail: {
      tags: ['Quirks'],
      summary: 'Incompatible nested allOf schemas',
      description:
        'Handling cases for when a nested `allOf` cannot be merged together.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)',
      operationId: 'quirks_incompatibleNestedAllOf',
    },
  })
  .patch('/anything/quirks/polymorphism', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.quirks_partiallyUsableIncompatibleAllOfBody,
    detail: {
      tags: ['Quirks'],
      summary: 'Incompatible allOf schemas on a root requestBody (with other schema properties)',
      description:
        "Like `quirks_entirelyIncompatibleAllOf`, when we're to merge an `allOf` together we eliminate it, however this schema here has additional properties (`description`) alongside that `allOf` so it's not a wholly empty schema and we can use it. Unfortunately since we don't have any of the real data for the request body to use we treat this as a string input with a `format` of `json` so that the user can input a raw JSON input to make their request with.\n\nUnfortunately in this case we don't support `description` on the root schema so it won't show up, but a large input box still will for the user. Obviously all of this less than ideal as we're losing request body schema data but since the `allOf` present is incompatible it's unusable and this is the best we can do under the circumstances.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#schemaObject)\n\n* [3.1.0 Schema Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#schemaObject)",
      operationId: 'quirks_partiallyUsableIncompatibleAllOf',
    },
  })
