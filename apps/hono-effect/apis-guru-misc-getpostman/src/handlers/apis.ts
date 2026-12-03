import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apisHandler = new Hono()
  .get(
    '/apis',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{since}}'] })),
          until: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{until}}'] })),
          createdBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{createdBy}}'] }),
          ),
          updatedBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{updatedBy}}'] }),
          ),
          isPublic: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{isPublic}}'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{name}}'] })),
          summary: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{summary}}'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{description}}'] }),
          ),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{sort}}'] })),
          direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{direction}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is description.'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sync Service API'] }),
              ),
              summary: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['This is supposed to be a short summary.'],
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is an updated Description'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['New name'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0'] })),
              source: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['{{apiVersionId}}'] }),
                  ),
                  relations: Schema.optionalKey(
                    Schema.Struct({
                      documentation: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      mock: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      monitor: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                    }),
                  ),
                  schema: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.0'] })),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/contracttest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/documentation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/environment',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/integrationtest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/monitor',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contracttest: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-1'] })),
          ),
          documentation: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-3'] })),
          ),
          mock: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['mock-uid-1'] })),
          ),
          testsuite: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['collection-uid-1'] })),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['yaml'] }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                  ],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.Struct({
              language: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['json'] }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                  ],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          apiVersionId: Schema.String,
          schemaId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My generated collection'] }),
          ),
          relations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['contracttest'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/testsuite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiId}}'] }),
          apiVersionId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiVersionId}}'] }),
          entityType: Schema.String.annotate({ jsonSchemaExamples: ['{{entityType}}'] }),
          entityId: Schema.String.annotate({ jsonSchemaExamples: ['{{entityId}}'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
