import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apisHandler = new Hono()
  .get(
    '/apis',
    tbValidator(
      'query',
      Type.Object({
        workspace: Type.Optional(Type.String({ examples: ['{{workspaceId}}'] })),
        since: Type.Optional(Type.String({ examples: ['{{since}}'] })),
        until: Type.Optional(Type.String({ examples: ['{{until}}'] })),
        createdBy: Type.Optional(Type.String({ examples: ['{{createdBy}}'] })),
        updatedBy: Type.Optional(Type.String({ examples: ['{{updatedBy}}'] })),
        isPublic: Type.Optional(Type.String({ examples: ['{{isPublic}}'] })),
        name: Type.Optional(Type.String({ examples: ['{{name}}'] })),
        summary: Type.Optional(Type.String({ examples: ['{{summary}}'] })),
        description: Type.Optional(Type.String({ examples: ['{{description}}'] })),
        sort: Type.Optional(Type.String({ examples: ['{{sort}}'] })),
        direction: Type.Optional(Type.String({ examples: ['{{direction}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis',
    tbValidator(
      'query',
      Type.Object({ workspace: Type.Optional(Type.String({ examples: ['{{workspaceId}}'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        api: Type.Optional(
          Type.Object({
            description: Type.Optional(Type.String({ examples: ['This is description.'] })),
            name: Type.Optional(Type.String({ examples: ['Sync Service API'] })),
            summary: Type.Optional(
              Type.String({ examples: ['This is supposed to be a short summary.'] }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apis/:apiId', tbValidator('param', Type.Object({ apiId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/apis/:apiId',
    tbValidator('param', Type.Object({ apiId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        api: Type.Optional(
          Type.Object({
            description: Type.Optional(
              Type.String({ examples: ['This is an updated Description'] }),
            ),
            name: Type.Optional(Type.String({ examples: ['New name'] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apis/:apiId', tbValidator('param', Type.Object({ apiId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/apis/:apiId/versions',
    tbValidator('param', Type.Object({ apiId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions',
    tbValidator('param', Type.Object({ apiId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        version: Type.Optional(
          Type.Object({
            name: Type.Optional(Type.String({ examples: ['1.0'] })),
            source: Type.Optional(
              Type.Object({
                id: Type.Optional(Type.String({ examples: ['{{apiVersionId}}'] })),
                relations: Type.Optional(
                  Type.Object({
                    documentation: Type.Optional(Type.Boolean({ examples: [true] })),
                    mock: Type.Optional(Type.Boolean({ examples: [true] })),
                    monitor: Type.Optional(Type.Boolean({ examples: [true] })),
                  }),
                ),
                schema: Type.Optional(Type.Boolean({ examples: [true] })),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        version: Type.Optional(
          Type.Object({ name: Type.Optional(Type.String({ examples: ['2.0'] })) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId/versions/:apiVersionId',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/contracttest',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/documentation',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/environment',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/integrationtest',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/monitor',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/relations',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/relations',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        contracttest: Type.Optional(Type.Array(Type.String({ examples: ['collection-uid-1'] }))),
        documentation: Type.Optional(Type.Array(Type.String({ examples: ['collection-uid-3'] }))),
        mock: Type.Optional(Type.Array(Type.String({ examples: ['mock-uid-1'] }))),
        testsuite: Type.Optional(Type.Array(Type.String({ examples: ['collection-uid-1'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        schema: Type.Optional(
          Type.Object({
            language: Type.Optional(Type.String({ examples: ['yaml'] })),
            schema: Type.Optional(
              Type.String({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              }),
            ),
            type: Type.Optional(Type.String({ examples: ['openapi3'] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    tbValidator(
      'param',
      Type.Object({ apiId: Type.String(), apiVersionId: Type.String(), schemaId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    tbValidator(
      'param',
      Type.Object({ apiId: Type.String(), apiVersionId: Type.String(), schemaId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        schema: Type.Optional(
          Type.Object({
            language: Type.Optional(Type.String({ examples: ['json'] })),
            schema: Type.Optional(
              Type.String({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              }),
            ),
            type: Type.Optional(Type.String({ examples: ['openapi3'] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    tbValidator(
      'param',
      Type.Object({ apiId: Type.String(), apiVersionId: Type.String(), schemaId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ workspace: Type.Optional(Type.String({ examples: ['{{workspaceId}}'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['My generated collection'] })),
        relations: Type.Optional(
          Type.Array(
            Type.Object({ type: Type.Optional(Type.String({ examples: ['contracttest'] })) }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/testsuite',
    tbValidator('param', Type.Object({ apiId: Type.String(), apiVersionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    tbValidator(
      'param',
      Type.Object({
        apiId: Type.String({ examples: ['{{apiId}}'] }),
        apiVersionId: Type.String({ examples: ['{{apiVersionId}}'] }),
        entityType: Type.String({ examples: ['{{entityType}}'] }),
        entityId: Type.String({ examples: ['{{entityId}}'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
