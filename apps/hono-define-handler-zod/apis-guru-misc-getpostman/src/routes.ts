import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getApisHandler = defineHandler({
  query: z.object({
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
})

export const postApisHandler = defineHandler({
  query: z.object({
    workspace: z
      .string()
      .meta({ examples: ['{{workspaceId}}'] })
      .exactOptional(),
  }),
  json: z.object({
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
  response: z.object({
    api: z
      .object({
        createdAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['This is supposed to handle markdown *descriptions*.'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sync API'] })
          .exactOptional(),
        summary: z
          .string()
          .meta({ examples: ['This is a summary'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApisApiIdHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  response: z.object({
    api: z
      .object({
        createdAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['This is a description.This is a description.'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sync API'] })
          .exactOptional(),
        summary: z
          .string()
          .meta({ examples: ['This is a summary'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putApisApiIdHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  json: z.object({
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
  response: z.object({
    api: z
      .object({
        createdAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['This is a description.'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sync API'] })
          .exactOptional(),
        summary: z
          .string()
          .meta({ examples: ['This is a summary'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteApisApiIdHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  response: z.object({
    api: z
      .object({
        id: z
          .string()
          .meta({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  response: z.object({
    versions: z
      .array(
        z.object({
          createdAt: z
            .string()
            .meta({ examples: ['2019-02-12 19:34:49'] })
            .exactOptional(),
          createdBy: z
            .string()
            .meta({ examples: ['5665'] })
            .exactOptional(),
          description: z
            .string()
            .meta({ examples: ['Description'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['0.1'] })
            .exactOptional(),
          summary: z
            .string()
            .meta({ examples: ['Summary'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ examples: ['2019-02-12 19:34:49'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postApisApiIdVersionsHandler = defineHandler({
  param: z.object({ apiId: z.string() }),
  json: z.object({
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
  response: z.object({
    version: z
      .object({
        api: z
          .string()
          .meta({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['1.0'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    version: z
      .object({
        api: z
          .string()
          .meta({ examples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'] })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({ examples: ['2019-07-21T16:31:15.000Z'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['0.1'] })
          .exactOptional(),
        schema: z
          .array(z.string().meta({ examples: ['3484cd1e-e00d-4c39-aea4-539663afe898'] }))
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-07-21T16:31:15.000Z'] })
          .exactOptional(),
        updatedBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  json: z.object({
    version: z
      .object({
        name: z
          .string()
          .meta({ examples: ['2.0'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    version: z
      .object({
        api: z
          .string()
          .meta({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({ examples: ['2019-07-26T11:24:15.000Z'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['12'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['2.0'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-08-09T09:27:36.000Z'] })
          .exactOptional(),
        updatedBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    version: z
      .object({
        id: z
          .string()
          .meta({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdContracttestHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    contracttest: z
      .array(
        z.object({
          collectionId: z
            .string()
            .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['C test'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdDocumentationHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    documentation: z
      .array(
        z.object({
          collectionId: z
            .string()
            .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['C test'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdEnvironmentHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    environment: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['C test'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdIntegrationtestHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    integrationtest: z
      .array(
        z.object({
          collectionId: z
            .string()
            .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['C test'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdMonitorHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    monitor: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
            .exactOptional(),
          monitorId: z
            .string()
            .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['C test'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdRelationsHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    relations: z
      .object({
        contracttest: z
          .object({
            '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': z
              .object({
                id: z
                  .string()
                  .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['C test'] })
                  .exactOptional(),
                updatedAt: z
                  .string()
                  .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        integrationtest: z
          .object({
            '521b0486-ab91-4d3a-9189-43c9380a0533': z
              .object({
                id: z
                  .string()
                  .meta({ examples: ['521b0486-ab91-4d3a-9189-43c9380a0533'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['C1'] })
                  .exactOptional(),
                updatedAt: z
                  .string()
                  .meta({ examples: ['2019-08-29T11:40:39.000Z'] })
                  .exactOptional(),
              })
              .exactOptional(),
            'a236b715-e682-460b-97b6-c1db24f7612e': z
              .object({
                id: z
                  .string()
                  .meta({ examples: ['a236b715-e682-460b-97b6-c1db24f7612e'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['C test'] })
                  .exactOptional(),
                updatedAt: z
                  .string()
                  .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        mock: z
          .object({
            '4ccd755f-2c80-481b-a262-49b55e12f5e1': z
              .object({
                id: z
                  .string()
                  .meta({ examples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Mock'] })
                  .exactOptional(),
                updatedAt: z
                  .string()
                  .meta({ examples: ['2019-08-20T10:18:13.000Z'] })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    examples: ['https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApisApiIdVersionsApiVersionIdRelationsHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  json: z.object({
    contracttest: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
    documentation: z.array(z.string().meta({ examples: ['collection-uid-3'] })).exactOptional(),
    mock: z.array(z.string().meta({ examples: ['mock-uid-1'] })).exactOptional(),
    testsuite: z.array(z.string().meta({ examples: ['collection-uid-1'] })).exactOptional(),
  }),
  response: z.object({
    contracttest: z
      .array(z.string().meta({ examples: ['5bcece87-ca4b-4e75-a967-2a6845626164'] }))
      .exactOptional(),
    documentation: z
      .array(z.string().meta({ examples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'] }))
      .exactOptional(),
    testsuite: z
      .array(z.string().meta({ examples: ['e525fa71-035e-4620-acda-ce878524f1e7'] }))
      .exactOptional(),
  }),
})

export const postApisApiIdVersionsApiVersionIdSchemasHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  json: z.object({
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
  response: z.object({
    schema: z
      .object({
        apiVersion: z
          .string()
          .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['yaml'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['openapi3'] })
          .exactOptional(),
        updateBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
  response: z.object({
    schema: z
      .object({
        apiVersion: z
          .string()
          .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['yaml'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['openapi3'] })
          .exactOptional(),
        updateBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
  json: z.object({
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
  response: z.object({
    schema: z
      .object({
        apiVersion: z
          .string()
          .meta({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] })
          .exactOptional(),
        createdAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
        createdBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['yaml'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['openapi3'] })
          .exactOptional(),
        updateBy: z
          .string()
          .meta({ examples: ['5665'] })
          .exactOptional(),
        updatedAt: z
          .string()
          .meta({ examples: ['2019-02-12 19:34:49'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string(), schemaId: z.string() }),
  query: z.object({
    workspace: z
      .string()
      .meta({ examples: ['{{workspaceId}}'] })
      .exactOptional(),
  }),
  json: z.object({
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
  response: z.object({
    collection: z
      .object({
        id: z
          .string()
          .meta({ examples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'] })
          .exactOptional(),
      })
      .exactOptional(),
    relations: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['contracttest'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getApisApiIdVersionsApiVersionIdTestsuiteHandler = defineHandler({
  param: z.object({ apiId: z.string(), apiVersionId: z.string() }),
  response: z.object({
    testsuite: z
      .array(
        z.object({
          collectionId: z
            .string()
            .meta({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['C test'] })
            .exactOptional(),
          updatedAt: z
            .string()
            .meta({ examples: ['2019-08-29T10:18:11.000Z'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaHandler =
  defineHandler({
    param: z.object({
      apiId: z.string().meta({ examples: ['{{apiId}}'] }),
      apiVersionId: z.string().meta({ examples: ['{{apiVersionId}}'] }),
      entityType: z.string().meta({ examples: ['{{entityType}}'] }),
      entityId: z.string().meta({ examples: ['{{entityId}}'] }),
    }),
    response: z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  })

export const getCollectionsHandler = defineHandler({
  response: z.object({
    collections: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Cloud API'] })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['631643'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['631643-dac5eac9-148d-a32e-b76b-3edee9da28f7'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postCollectionsHandler = defineHandler({
  json: z.object({
    collection: z
      .object({
        info: z
          .object({
            description: z
              .string()
              .meta({ examples: ['This is just a sample collection.'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Collection {{$randomInt}}'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: ['https://schema.getpostman.com/json/collection/v2.1.0/collection.json'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        item: z
          .array(
            z.object({
              item: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ examples: ['Sample POST Request'] })
                      .exactOptional(),
                    request: z
                      .object({
                        body: z
                          .object({
                            mode: z
                              .string()
                              .meta({ examples: ['raw'] })
                              .exactOptional(),
                            raw: z
                              .string()
                              .meta({ examples: ['{"data": "123"}'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({ examples: ['This is a sample POST Request'] })
                          .exactOptional(),
                        header: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .meta({ examples: ['Content-Type'] })
                                .exactOptional(),
                              value: z
                                .string()
                                .meta({ examples: ['application/json'] })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        method: z
                          .string()
                          .meta({ examples: ['POST'] })
                          .exactOptional(),
                        url: z
                          .string()
                          .meta({ examples: ['https://postman-echo.com/post'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['This is a folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    collection: z
      .object({
        id: z
          .string()
          .meta({ examples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sample Collection'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postCollectionsForkCollectionUidHandler = defineHandler({
  param: z.object({ collection_uid: z.string() }),
  query: z.object({
    workspace: z
      .string()
      .meta({ examples: ['{{workspace_id}}'] })
      .exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({ examples: ['Fork name'] })
      .exactOptional(),
  }),
})

export const postCollectionsMergeHandler = defineHandler({
  json: z.object({
    destination: z
      .string()
      .meta({ examples: ['{{destination_collection_uid}}'] })
      .exactOptional(),
    source: z
      .string()
      .meta({ examples: ['{{source_collection_uid}}'] })
      .exactOptional(),
    strategy: z
      .string()
      .meta({ examples: ['deleteSource'] })
      .exactOptional(),
  }),
})

export const getCollectionsCollectionUidHandler = defineHandler({
  param: z.object({ collection_uid: z.string() }),
  response: z.object({
    collection: z
      .object({
        info: z
          .object({
            _postman_id: z
              .string()
              .meta({ examples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'] })
              .exactOptional(),
            description: z
              .string()
              .meta({
                examples: [
                  'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                ],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Collection'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: ['https://schema.getpostman.com/json/collection/v2.0.0/collection.json'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        item: z
          .array(
            z.object({
              event: z
                .array(
                  z.object({
                    listen: z
                      .string()
                      .meta({ examples: ['test'] })
                      .exactOptional(),
                    script: z
                      .object({
                        exec: z
                          .string()
                          .meta({
                            examples: [
                              'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                            ],
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ examples: ['text/javascript'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Request Headers'] })
                .exactOptional(),
              request: z
                .object({
                  body: z
                    .object({
                      formdata: z.array(z.any()).exactOptional(),
                      mode: z
                        .string()
                        .meta({ examples: ['formdata'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ examples: [''] })
                    .exactOptional(),
                  header: z
                    .array(
                      z.object({
                        description: z
                          .string()
                          .meta({ examples: [''] })
                          .exactOptional(),
                        key: z
                          .string()
                          .meta({ examples: ['my-sample-header'] })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ examples: ['Lorem ipsum dolor sit amet'] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  method: z
                    .string()
                    .meta({ examples: ['GET'] })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ examples: ['https://echo.getpostman.com/headers'] })
                    .exactOptional(),
                })
                .exactOptional(),
              response: z.array(z.any()).exactOptional(),
            }),
          )
          .exactOptional(),
        variables: z.array(z.any()).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putCollectionsCollectionUidHandler = defineHandler({
  param: z.object({ collection_uid: z.string() }),
  json: z.object({
    collection: z
      .object({
        info: z
          .object({
            _postman_id: z
              .string()
              .meta({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] })
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['This is just a sample collection.'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Collection {{$randomInt}}'] })
              .exactOptional(),
            schema: z
              .string()
              .meta({
                examples: ['https://schema.getpostman.com/json/collection/v2.1.0/collection.json'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        item: z
          .array(
            z.object({
              item: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ examples: ['Sample POST Request'] })
                      .exactOptional(),
                    request: z
                      .object({
                        body: z
                          .object({
                            mode: z
                              .string()
                              .meta({ examples: ['raw'] })
                              .exactOptional(),
                            raw: z
                              .string()
                              .meta({ examples: ['{"data": "123"}'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        description: z
                          .string()
                          .meta({ examples: ['This is a sample POST Request'] })
                          .exactOptional(),
                        header: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .meta({ examples: ['Content-Type'] })
                                .exactOptional(),
                              value: z
                                .string()
                                .meta({ examples: ['application/json'] })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        method: z
                          .string()
                          .meta({ examples: ['POST'] })
                          .exactOptional(),
                        url: z
                          .string()
                          .meta({ examples: ['https://postman-echo.com/post'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['This is a folder'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    collection: z
      .object({
        id: z
          .string()
          .meta({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sample Collection'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteCollectionsCollectionUidHandler = defineHandler({
  param: z.object({ collection_uid: z.string() }),
  response: z.object({
    collection: z
      .object({
        id: z
          .string()
          .meta({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getEnvironmentsHandler = defineHandler({
  response: z.object({
    environments: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Postman Cloud API'] })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['631643'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postEnvironmentsHandler = defineHandler({
  json: z.object({
    environment: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Sample Environment Name (required)'] })
          .exactOptional(),
        values: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['variable_name_1'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ examples: ['The value of the variable'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    environment: z
      .object({
        id: z
          .string()
          .meta({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sample Environment Name (required)'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getEnvironmentsEnvironmentUidHandler = defineHandler({
  param: z.object({ environment_uid: z.string() }),
  response: z.object({
    environment: z
      .object({
        id: z
          .string()
          .meta({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Postman Cloud API.template'] })
          .exactOptional(),
        values: z
          .array(
            z.object({
              enabled: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
              hovered: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              key: z
                .string()
                .meta({ examples: ['postman_api_key'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['text'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ examples: [''] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putEnvironmentsEnvironmentUidHandler = defineHandler({
  param: z.object({ environment_uid: z.string() }),
  json: z.object({
    environment: z
      .object({
        name: z
          .string()
          .meta({ examples: ['New Name'] })
          .exactOptional(),
        values: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['name'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ examples: ['Bruce Wayne'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    environment: z
      .object({
        id: z
          .string()
          .meta({ examples: ['357668d2-84f1-2264-438b-113095359f80'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['New Name'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteEnvironmentsEnvironmentUidHandler = defineHandler({
  param: z.object({ environment_uid: z.string() }),
  response: z.object({
    environment: z
      .object({
        id: z
          .string()
          .meta({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postImportExportedHandler = defineHandler({
  response: z.object({
    collections: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Swagger Petstore'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postImportOpenapiHandler = defineHandler({
  json: z.object({
    input: z
      .object({
        info: z
          .object({
            license: z
              .object({
                name: z
                  .string()
                  .meta({ examples: ['MIT'] })
                  .exactOptional(),
              })
              .exactOptional(),
            title: z
              .string()
              .meta({ examples: ['Swagger Petstore'] })
              .exactOptional(),
            version: z
              .string()
              .meta({ examples: ['1.0.0'] })
              .exactOptional(),
          })
          .exactOptional(),
        openapi: z
          .string()
          .meta({ examples: ['3.0.0'] })
          .exactOptional(),
        paths: z
          .object({
            '/pets': z
              .object({
                get: z
                  .object({
                    operationId: z
                      .string()
                      .meta({ examples: ['listPets'] })
                      .exactOptional(),
                    parameters: z
                      .array(
                        z.object({
                          description: z
                            .string()
                            .meta({ examples: ['limit'] })
                            .exactOptional(),
                          in: z
                            .string()
                            .meta({ examples: ['query'] })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ examples: ['limit'] })
                            .exactOptional(),
                          required: z
                            .boolean()
                            .meta({ examples: [false] })
                            .exactOptional(),
                          schema: z
                            .object({
                              format: z
                                .string()
                                .meta({ examples: ['int32'] })
                                .exactOptional(),
                              type: z
                                .string()
                                .meta({ examples: ['integer'] })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    responses: z
                      .object({
                        default: z
                          .object({
                            content: z
                              .object({
                                'application/json': z
                                  .object({
                                    schema: z
                                      .object({
                                        properties: z
                                          .object({
                                            code: z
                                              .object({
                                                format: z
                                                  .string()
                                                  .meta({ examples: ['int32'] })
                                                  .exactOptional(),
                                                type: z
                                                  .string()
                                                  .meta({ examples: ['integer'] })
                                                  .exactOptional(),
                                              })
                                              .exactOptional(),
                                            message: z
                                              .object({
                                                type: z
                                                  .string()
                                                  .meta({ examples: ['string'] })
                                                  .exactOptional(),
                                              })
                                              .exactOptional(),
                                          })
                                          .exactOptional(),
                                        required: z
                                          .array(z.string().meta({ examples: ['code'] }))
                                          .exactOptional(),
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            description: z
                              .string()
                              .meta({ examples: ['unexpected error'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    summary: z
                      .string()
                      .meta({ examples: ['List all pets'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        servers: z
          .array(
            z.object({
              url: z
                .string()
                .meta({ examples: ['http://petstore.swagger.io/v1'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['json'] })
      .exactOptional(),
  }),
  response: z.object({
    collections: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Swagger Petstore'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getMeHandler = defineHandler({
  response: z.object({
    operations: z
      .array(
        z.object({
          limit: z
            .number()
            .meta({ examples: [1000000] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['mock_usage'] })
            .exactOptional(),
          overage: z
            .number()
            .meta({ examples: [0] })
            .exactOptional(),
          usage: z
            .number()
            .meta({ examples: [2382] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    user: z
      .object({
        avatar: z
          .string()
          .meta({ examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['janedoe@example.com'] })
          .exactOptional(),
        fullName: z
          .string()
          .meta({ examples: ['Jane Doe'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['631643'] })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['janedoe'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getMocksHandler = defineHandler({
  response: z.object({
    mocks: z
      .array(
        z.object({
          collection: z
            .string()
            .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
            .exactOptional(),
          environment: z
            .string()
            .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
          mockUrl: z
            .string()
            .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['1679925'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postMocksHandler = defineHandler({
  json: z.object({
    mock: z
      .object({
        collection: z
          .string()
          .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    mock: z
      .object({
        collection: z
          .string()
          .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
          .exactOptional(),
        mockUrl: z
          .string()
          .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
          .exactOptional(),
        owner: z
          .string()
          .meta({ examples: ['1679925'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getMocksMockUidHandler = defineHandler({
  param: z.object({ mock_uid: z.string() }),
  response: z.object({
    mock: z
      .object({
        collection: z
          .string()
          .meta({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
          .exactOptional(),
        mockUrl: z
          .string()
          .meta({ examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'] })
          .exactOptional(),
        owner: z
          .string()
          .meta({ examples: ['1679925'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putMocksMockUidHandler = defineHandler({
  param: z.object({ mock_uid: z.string() }),
  json: z.object({
    mock: z
      .object({
        description: z
          .string()
          .meta({ examples: ['example describing update mock description'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['My Mock Server'] })
          .exactOptional(),
        private: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        versionTag: z
          .string()
          .meta({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    mock: z
      .object({
        collection: z
          .string()
          .meta({ examples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'] })
          .exactOptional(),
        config: z
          .object({
            headers: z.array(z.any()).exactOptional(),
            matchBody: z
              .boolean()
              .meta({ examples: [false] })
              .exactOptional(),
            matchQueryParams: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            matchWildcards: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
          .exactOptional(),
        mockUrl: z
          .string()
          .meta({ examples: ['https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['My Mock Server'] })
          .exactOptional(),
        owner: z
          .string()
          .meta({ examples: ['11582779'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteMocksMockUidHandler = defineHandler({
  param: z.object({ mock_uid: z.string() }),
  response: z.object({
    mock: z
      .object({
        id: z
          .string()
          .meta({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postMocksMockUidPublishHandler = defineHandler({
  param: z.object({ mock_uid: z.string() }),
  response: z.object({
    mock: z
      .object({
        id: z
          .string()
          .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteMocksMockUidUnpublishHandler = defineHandler({
  param: z.object({ mock_uid: z.string() }),
  response: z.object({
    mock: z
      .object({
        id: z
          .string()
          .meta({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getMonitorsHandler = defineHandler({
  response: z.object({
    monitors: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Batman & Sherlock Holmes Monitor'] })
            .exactOptional(),
          owner: z
            .string()
            .meta({ examples: ['5852'] })
            .exactOptional(),
          uid: z
            .string()
            .meta({ examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postMonitorsHandler = defineHandler({
  json: z.object({
    monitor: z
      .object({
        collection: z
          .string()
          .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
          .exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['This is a Monitor Name'] })
          .exactOptional(),
        schedule: z
          .object({
            cron: z
              .string()
              .meta({ examples: ['0 0 * * *'] })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ examples: ['Asia/Kolkata'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    monitor: z
      .object({
        id: z
          .string()
          .meta({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Monitor Name'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getMonitorsMonitorUidHandler = defineHandler({
  param: z.object({ monitor_uid: z.string() }),
  response: z.object({
    monitor: z
      .object({
        collectionUid: z
          .string()
          .meta({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] })
          .exactOptional(),
        distribution: z.array(z.any()).exactOptional(),
        environmentUid: z
          .string()
          .meta({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
          .exactOptional(),
        lastRun: z
          .object({
            finishedAt: z
              .string()
              .meta({ examples: ['2020-03-25T15:45:31.340Z'] })
              .exactOptional(),
            startedAt: z
              .string()
              .meta({ examples: ['2020-03-25T15:45:29.218Z'] })
              .exactOptional(),
            stats: z
              .object({
                assertions: z
                  .object({
                    failed: z
                      .number()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    total: z
                      .number()
                      .meta({ examples: [8] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                requests: z
                  .object({
                    total: z
                      .number()
                      .meta({ examples: [4] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            status: z
              .string()
              .meta({ examples: ['failed'] })
              .exactOptional(),
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Postman Echo Monitor'] })
          .exactOptional(),
        notifications: z
          .object({
            onError: z
              .array(
                z.object({
                  email: z
                    .string()
                    .meta({ examples: ['john.appleseed@example.com'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            onFailure: z
              .array(
                z.object({
                  email: z
                    .string()
                    .meta({ examples: ['john.appleseed@example.com'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        options: z
          .object({
            followRedirects: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
            requestDelay: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            requestTimeout: z
              .number()
              .meta({ examples: [3000] })
              .exactOptional(),
            strictSSL: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
        owner: z
          .string()
          .meta({ examples: ['5852'] })
          .exactOptional(),
        schedule: z
          .object({
            cron: z
              .string()
              .meta({ examples: ['0 0 * * * *'] })
              .exactOptional(),
            nextRun: z
              .string()
              .meta({ examples: ['2016-11-30T09:30:00.000Z'] })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ examples: ['Asia/Calcutta'] })
              .exactOptional(),
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putMonitorsMonitorUidHandler = defineHandler({
  param: z.object({ monitor_uid: z.string() }),
  json: z.object({
    monitor: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Updated Monitor Name'] })
          .exactOptional(),
        schedule: z
          .object({
            cron: z
              .string()
              .meta({ examples: ['*/5 * * * *'] })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ examples: ['America/Chicago'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    monitor: z
      .object({
        id: z
          .string()
          .meta({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Updated Monitor Name'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteMonitorsMonitorUidHandler = defineHandler({
  param: z.object({ monitor_uid: z.string() }),
  response: z.object({
    monitor: z
      .object({
        id: z
          .string()
          .meta({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
          .exactOptional(),
        uid: z
          .string()
          .meta({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postMonitorsMonitorUidRunHandler = defineHandler({
  param: z.object({ monitor_uid: z.string() }),
  response: z.object({
    run: z
      .object({
        executions: z
          .array(
            z.object({
              id: z
                .number()
                .meta({ examples: [1] })
                .exactOptional(),
              item: z
                .object({
                  id: z
                    .string()
                    .meta({ examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Sample POST Request'] })
                    .exactOptional(),
                })
                .exactOptional(),
              request: z
                .object({
                  body: z
                    .object({
                      contentLength: z
                        .number()
                        .meta({ examples: [18] })
                        .exactOptional(),
                      mode: z
                        .string()
                        .meta({ examples: ['raw'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  headers: z
                    .object({
                      accept: z
                        .string()
                        .meta({ examples: ['*/*'] })
                        .exactOptional(),
                      'accept-encoding': z
                        .string()
                        .meta({ examples: ['gzip, deflate'] })
                        .exactOptional(),
                      'content-length': z
                        .number()
                        .meta({ examples: [18] })
                        .exactOptional(),
                      'content-type': z
                        .string()
                        .meta({ examples: ['application/json'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  method: z
                    .string()
                    .meta({ examples: ['POST'] })
                    .exactOptional(),
                  timestamp: z
                    .string()
                    .meta({ examples: ['2016-12-04T14:30:26.025Z'] })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ examples: ['echo.getpostman.com/post'] })
                    .exactOptional(),
                })
                .exactOptional(),
              response: z
                .object({
                  body: z
                    .object({
                      contentLength: z
                        .number()
                        .meta({ examples: [298] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  code: z
                    .number()
                    .meta({ examples: [200] })
                    .exactOptional(),
                  headers: z
                    .object({
                      connection: z
                        .string()
                        .meta({ examples: ['keep-alive'] })
                        .exactOptional(),
                      'content-encoding': z
                        .string()
                        .meta({ examples: ['gzip'] })
                        .exactOptional(),
                      'content-type': z
                        .string()
                        .meta({ examples: ['application/json'] })
                        .exactOptional(),
                      date: z
                        .string()
                        .meta({ examples: ['Sun, 04 Dec 2016 14:30:26 GMT'] })
                        .exactOptional(),
                      'transfer-encoding': z
                        .string()
                        .meta({ examples: ['chunked'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  responseSize: z
                    .number()
                    .meta({ examples: [298] })
                    .exactOptional(),
                  responseTime: z
                    .number()
                    .meta({ examples: [26] })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        failures: z
          .array(
            z.object({
              assertion: z
                .object({
                  'Status code is 400': z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                })
                .exactOptional(),
              executionId: z
                .number()
                .meta({ examples: [2] })
                .exactOptional(),
              message: z
                .string()
                .meta({ examples: ["Expected 'Status code is 400' to be truthy"] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['AssertionError'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        info: z
          .object({
            collectionUid: z
              .string()
              .meta({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] })
              .exactOptional(),
            finishedAt: z
              .string()
              .meta({ examples: ['2016-12-04T14:30:26.000Z'] })
              .exactOptional(),
            jobId: z
              .string()
              .meta({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] })
              .exactOptional(),
            monitorId: z
              .string()
              .meta({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Sample Collection monitor 1 #56'] })
              .exactOptional(),
            startedAt: z
              .string()
              .meta({ examples: ['2016-12-04T14:30:25.000Z'] })
              .exactOptional(),
            status: z
              .string()
              .meta({ examples: ['failed'] })
              .exactOptional(),
          })
          .exactOptional(),
        stats: z
          .object({
            assertions: z
              .object({
                failed: z
                  .number()
                  .meta({ examples: [1] })
                  .exactOptional(),
                total: z
                  .number()
                  .meta({ examples: [1] })
                  .exactOptional(),
              })
              .exactOptional(),
            requests: z
              .object({
                failed: z
                  .number()
                  .meta({ examples: [1] })
                  .exactOptional(),
                total: z
                  .number()
                  .meta({ examples: [3] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postWebhooksHandler = defineHandler({
  query: z.object({
    workspace: z
      .string()
      .meta({ examples: ['{{workspace_id}}'] })
      .exactOptional(),
  }),
  json: z.object({
    webhook: z
      .object({
        collection: z
          .string()
          .meta({ examples: ['{{collection_id}}'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['{{webhook_name}}'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getWorkspacesHandler = defineHandler({
  response: z.object({
    workspaces: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['My Workspace'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['personal'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postWorkspacesHandler = defineHandler({
  json: z.object({
    workspace: z
      .object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Straw hats'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Some description'] })
          .exactOptional(),
        environments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['env'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        mocks: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        monitors: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['New Workspace'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['personal'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    workspace: z
      .object({
        id: z
          .string()
          .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['New Workspace'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({ workspace_id: z.string() }),
  response: z.object({
    workspace: z
      .object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Mock demo - collection'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Demos.'] })
          .exactOptional(),
        environments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Mock demo - CNX'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Demo workspace'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['personal'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putWorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({ workspace_id: z.string() }),
  json: z.object({
    workspace: z
      .object({
        collections: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Straw hats'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Some description'] })
          .exactOptional(),
        environments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['env'] })
                .exactOptional(),
              uid: z
                .string()
                .meta({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        mocks: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        monitors: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['New Workspace updated'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: z.object({
    workspace: z
      .object({
        id: z
          .string()
          .meta({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['New Workspace'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({ workspace_id: z.string() }),
  response: z.object({
    workspace: z
      .object({
        id: z
          .string()
          .meta({ examples: ['{{workspace_id}}'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})
