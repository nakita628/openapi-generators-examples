import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apisHandler = new Hono()
  .get(
    '/apis',
    sValidator(
      'query',
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
        since: z
          .string()
          .meta({ examples: ['{{since}}'] })
          .exactOptional(),
        until: z
          .string()
          .meta({ examples: ['{{until}}'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['{{createdBy}}'] })
          .exactOptional(),
        updatedBy: z
          .string()
          .meta({ examples: ['{{updatedBy}}'] })
          .exactOptional(),
        isPublic: z
          .string()
          .meta({ examples: ['{{isPublic}}'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['{{name}}'] })
          .exactOptional(),
        summary: z
          .string()
          .meta({ examples: ['{{summary}}'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['{{description}}'] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['{{sort}}'] })
          .exactOptional(),
        direction: z
          .string()
          .meta({ examples: ['{{direction}}'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis',
    sValidator(
      'query',
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        api: z
          .object({
            description: z
              .string()
              .meta({ examples: ['This is description.'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sync Service API'] })
              .exactOptional(),
            summary: z
              .string()
              .meta({ examples: ['This is supposed to be a short summary.'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apis/:apiId', sValidator('param', z.object({ apiId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/apis/:apiId',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'json',
      z.object({
        api: z
          .object({
            description: z
              .string()
              .meta({ examples: ['This is an updated Description'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['New name'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apis/:apiId', sValidator('param', z.object({ apiId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/apis/:apiId/versions', sValidator('param', z.object({ apiId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/:apiId/versions',
    sValidator('param', z.object({ apiId: z.string() })),
    sValidator(
      'json',
      z.object({
        version: z
          .object({
            name: z
              .string()
              .meta({ examples: ['1.0'] })
              .exactOptional(),
            source: z
              .object({
                id: z
                  .string()
                  .meta({ examples: ['{{apiVersionId}}'] })
                  .exactOptional(),
                relations: z
                  .object({
                    documentation: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    mock: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    monitor: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                schema: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    sValidator(
      'json',
      z.object({
        version: z
          .object({
            name: z
              .string()
              .meta({ examples: ['2.0'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/contracttest',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/documentation',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/environment',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/integrationtest',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/monitor',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    sValidator(
      'json',
      z.object({
        contracttest: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
        documentation: z.array(z.string().meta({ examples: ['collection-uid-3'] })).exactOptional(),
        mock: z.array(z.string().meta({ examples: ['mock-uid-1'] })).exactOptional(),
        testsuite: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    sValidator(
      'json',
      z.object({
        schema: z
          .object({
            language: z
              .string()
              .meta({ examples: ['yaml'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator(
      'param',
      z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        schema: z
          .object({
            language: z
              .string()
              .meta({ examples: ['json'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: [
                  '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
                ],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['openapi3'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    sValidator(
      'param',
      z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        workspace: z
          .string()
          .meta({ examples: ['{{workspaceId}}'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ examples: ['My generated collection'] })
          .exactOptional(),
        relations: z
          .array(
            z.object({
              type: z
                .string()
                .meta({ examples: ['contracttest'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/testsuite',
    sValidator('param', z.object({ apiId: z.string(), apiVersionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    sValidator(
      'param',
      z.object({
        apiId: z.string().meta({ examples: ['{{apiId}}'] }),
        apiVersionId: z.string().meta({ examples: ['{{apiVersionId}}'] }),
        entityType: z.string().meta({ examples: ['{{entityType}}'] }),
        entityId: z.string().meta({ examples: ['{{entityId}}'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
