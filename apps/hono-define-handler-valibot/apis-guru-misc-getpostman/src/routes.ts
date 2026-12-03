import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getApisHandler = defineHandler({
  query: v.partial(
    v.object({
      workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] })),
      since: v.pipe(v.string(), v.metadata({ examples: ['{{since}}'] })),
      until: v.pipe(v.string(), v.metadata({ examples: ['{{until}}'] })),
      createdBy: v.pipe(v.string(), v.metadata({ examples: ['{{createdBy}}'] })),
      updatedBy: v.pipe(v.string(), v.metadata({ examples: ['{{updatedBy}}'] })),
      isPublic: v.pipe(v.string(), v.metadata({ examples: ['{{isPublic}}'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['{{name}}'] })),
      summary: v.pipe(v.string(), v.metadata({ examples: ['{{summary}}'] })),
      description: v.pipe(v.string(), v.metadata({ examples: ['{{description}}'] })),
      sort: v.pipe(v.string(), v.metadata({ examples: ['{{sort}}'] })),
      direction: v.pipe(v.string(), v.metadata({ examples: ['{{direction}}'] })),
    }),
  ),
})

export const postApisHandler = defineHandler({
  query: v.partial(
    v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] })) }),
  ),
  json: v.partial(
    v.object({
      api: v.partial(
        v.object({
          description: v.pipe(v.string(), v.metadata({ examples: ['This is description.'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sync Service API'] })),
          summary: v.pipe(
            v.string(),
            v.metadata({ examples: ['This is supposed to be a short summary.'] }),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      api: v.partial(
        v.object({
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['This is supposed to handle markdown *descriptions*.'] }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sync API'] })),
          summary: v.pipe(v.string(), v.metadata({ examples: ['This is a summary'] })),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
        }),
      ),
    }),
  ),
})

export const getApisApiIdHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  response: v.partial(
    v.object({
      api: v.partial(
        v.object({
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['This is a description.This is a description.'] }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sync API'] })),
          summary: v.pipe(v.string(), v.metadata({ examples: ['This is a summary'] })),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
        }),
      ),
    }),
  ),
})

export const putApisApiIdHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  json: v.partial(
    v.object({
      api: v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['This is an updated Description'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New name'] })),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      api: v.partial(
        v.object({
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          description: v.pipe(v.string(), v.metadata({ examples: ['This is a description.'] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sync API'] })),
          summary: v.pipe(v.string(), v.metadata({ examples: ['This is a summary'] })),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
        }),
      ),
    }),
  ),
})

export const deleteApisApiIdHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  response: v.partial(
    v.object({
      api: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['387c2863-6ee3-4a56-8210-225f774edade'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  response: v.partial(
    v.object({
      versions: v.array(
        v.partial(
          v.object({
            createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
            createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
            description: v.pipe(v.string(), v.metadata({ examples: ['Description'] })),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
            summary: v.pipe(v.string(), v.metadata({ examples: ['Summary'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          }),
        ),
      ),
    }),
  ),
})

export const postApisApiIdVersionsHandler = defineHandler({
  param: v.object({ apiId: v.string() }),
  json: v.partial(
    v.object({
      version: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['1.0'] })),
          source: v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['{{apiVersionId}}'] })),
              relations: v.partial(
                v.object({
                  documentation: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  mock: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  monitor: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
              schema: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      version: v.partial(
        v.object({
          api: v.pipe(
            v.string(),
            v.metadata({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['1.0'] })),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      version: v.partial(
        v.object({
          api: v.pipe(
            v.string(),
            v.metadata({ examples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'] }),
          ),
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-07-21T16:31:15.000Z'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
          schema: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['3484cd1e-e00d-4c39-aea4-539663afe898'] })),
          ),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-07-21T16:31:15.000Z'] })),
          updatedBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
        }),
      ),
    }),
  ),
})

export const putApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  json: v.partial(
    v.object({
      version: v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['2.0'] })) })),
    }),
  ),
  response: v.partial(
    v.object({
      version: v.partial(
        v.object({
          api: v.pipe(
            v.string(),
            v.metadata({ examples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'] }),
          ),
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-07-26T11:24:15.000Z'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['12'] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['2.0'] })),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-09T09:27:36.000Z'] })),
          updatedBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
        }),
      ),
    }),
  ),
})

export const deleteApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      version: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdContracttestHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      contracttest: v.array(
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.string(),
              v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdDocumentationHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      documentation: v.array(
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.string(),
              v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdEnvironmentHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      environment: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdIntegrationtestHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      integrationtest: v.array(
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.string(),
              v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdMonitorHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      monitor: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
            ),
            monitorId: v.pipe(
              v.string(),
              v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdRelationsHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      relations: v.partial(
        v.object({
          contracttest: v.partial(
            v.object({
              '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
                  updatedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                  ),
                }),
              ),
            }),
          ),
          integrationtest: v.partial(
            v.object({
              '521b0486-ab91-4d3a-9189-43c9380a0533': v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['521b0486-ab91-4d3a-9189-43c9380a0533'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['C1'] })),
                  updatedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2019-08-29T11:40:39.000Z'] }),
                  ),
                }),
              ),
              'a236b715-e682-460b-97b6-c1db24f7612e': v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['a236b715-e682-460b-97b6-c1db24f7612e'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
                  updatedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] }),
                  ),
                }),
              ),
            }),
          ),
          mock: v.partial(
            v.object({
              '4ccd755f-2c80-481b-a262-49b55e12f5e1': v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Mock'] })),
                  updatedAt: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2019-08-20T10:18:13.000Z'] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io'],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postApisApiIdVersionsApiVersionIdRelationsHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  json: v.partial(
    v.object({
      contracttest: v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-1'] }))),
      documentation: v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-3'] }))),
      mock: v.array(v.pipe(v.string(), v.metadata({ examples: ['mock-uid-1'] }))),
      testsuite: v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-1'] }))),
    }),
  ),
  response: v.partial(
    v.object({
      contracttest: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['5bcece87-ca4b-4e75-a967-2a6845626164'] })),
      ),
      documentation: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'] })),
      ),
      testsuite: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['e525fa71-035e-4620-acda-ce878524f1e7'] })),
      ),
    }),
  ),
})

export const postApisApiIdVersionsApiVersionIdSchemasHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  json: v.partial(
    v.object({
      schema: v.partial(
        v.object({
          language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
          schema: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
              ],
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      schema: v.partial(
        v.object({
          apiVersion: v.pipe(
            v.string(),
            v.metadata({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] }),
          ),
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] }),
          ),
          language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
          updateBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string(), schemaId: v.string() }),
  response: v.partial(
    v.object({
      schema: v.partial(
        v.object({
          apiVersion: v.pipe(
            v.string(),
            v.metadata({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] }),
          ),
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] }),
          ),
          language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
          updateBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
        }),
      ),
    }),
  ),
})

export const putApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string(), schemaId: v.string() }),
  json: v.partial(
    v.object({
      schema: v.partial(
        v.object({
          language: v.pipe(v.string(), v.metadata({ examples: ['json'] })),
          schema: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
              ],
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      schema: v.partial(
        v.object({
          apiVersion: v.pipe(
            v.string(),
            v.metadata({ examples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'] }),
          ),
          createdAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
          createdBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'] }),
          ),
          language: v.pipe(v.string(), v.metadata({ examples: ['yaml'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['openapi3'] })),
          updateBy: v.pipe(v.string(), v.metadata({ examples: ['5665'] })),
          updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-02-12 19:34:49'] })),
        }),
      ),
    }),
  ),
})

export const postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string(), schemaId: v.string() }),
  query: v.partial(
    v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] })) }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['My generated collection'] })),
      relations: v.array(
        v.partial(
          v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['contracttest'] })) }),
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      collection: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'] }),
          ),
        }),
      ),
      relations: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'] }),
            ),
            type: v.pipe(v.string(), v.metadata({ examples: ['contracttest'] })),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdTestsuiteHandler = defineHandler({
  param: v.object({ apiId: v.string(), apiVersionId: v.string() }),
  response: v.partial(
    v.object({
      testsuite: v.array(
        v.partial(
          v.object({
            collectionId: v.pipe(
              v.string(),
              v.metadata({ examples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['C test'] })),
            updatedAt: v.pipe(v.string(), v.metadata({ examples: ['2019-08-29T10:18:11.000Z'] })),
          }),
        ),
      ),
    }),
  ),
})

export const putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaHandler =
  defineHandler({
    param: v.object({
      apiId: v.pipe(v.string(), v.metadata({ examples: ['{{apiId}}'] })),
      apiVersionId: v.pipe(v.string(), v.metadata({ examples: ['{{apiVersionId}}'] })),
      entityType: v.pipe(v.string(), v.metadata({ examples: ['{{entityType}}'] })),
      entityId: v.pipe(v.string(), v.metadata({ examples: ['{{entityId}}'] })),
    }),
    response: v.partial(
      v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
    ),
  })

export const getCollectionsHandler = defineHandler({
  response: v.partial(
    v.object({
      collections: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Cloud API'] })),
            owner: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['631643-dac5eac9-148d-a32e-b76b-3edee9da28f7'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postCollectionsHandler = defineHandler({
  json: v.partial(
    v.object({
      collection: v.partial(
        v.object({
          info: v.partial(
            v.object({
              description: v.pipe(
                v.string(),
                v.metadata({ examples: ['This is just a sample collection.'] }),
              ),
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
              ),
              schema: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                  ],
                }),
              ),
            }),
          ),
          item: v.array(
            v.partial(
              v.object({
                item: v.array(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.metadata({ examples: ['Sample POST Request'] })),
                      request: v.partial(
                        v.object({
                          body: v.partial(
                            v.object({
                              mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                              raw: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['{"data": "123"}'] }),
                              ),
                            }),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['This is a sample POST Request'] }),
                          ),
                          header: v.array(
                            v.partial(
                              v.object({
                                key: v.pipe(v.string(), v.metadata({ examples: ['Content-Type'] })),
                                value: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['application/json'] }),
                                ),
                              }),
                            ),
                          ),
                          method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                          url: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['https://postman-echo.com/post'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      collection: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postCollectionsForkCollectionUidHandler = defineHandler({
  param: v.object({ collection_uid: v.string() }),
  query: v.partial(
    v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
  ),
  json: v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['Fork name'] })) })),
})

export const postCollectionsMergeHandler = defineHandler({
  json: v.partial(
    v.object({
      destination: v.pipe(v.string(), v.metadata({ examples: ['{{destination_collection_uid}}'] })),
      source: v.pipe(v.string(), v.metadata({ examples: ['{{source_collection_uid}}'] })),
      strategy: v.pipe(v.string(), v.metadata({ examples: ['deleteSource'] })),
    }),
  ),
})

export const getCollectionsCollectionUidHandler = defineHandler({
  param: v.object({ collection_uid: v.string() }),
  response: v.partial(
    v.object({
      collection: v.partial(
        v.object({
          info: v.partial(
            v.object({
              _postman_id: v.pipe(
                v.string(),
                v.metadata({ examples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'] }),
              ),
              description: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                  ],
                }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
              schema: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                  ],
                }),
              ),
            }),
          ),
          item: v.array(
            v.partial(
              v.object({
                event: v.array(
                  v.partial(
                    v.object({
                      listen: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
                      script: v.partial(
                        v.object({
                          exec: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                              ],
                            }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['text/javascript'] })),
                        }),
                      ),
                    }),
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Request Headers'] })),
                request: v.partial(
                  v.object({
                    body: v.partial(
                      v.object({
                        formdata: v.array(v.any()),
                        mode: v.pipe(v.string(), v.metadata({ examples: ['formdata'] })),
                      }),
                    ),
                    description: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    header: v.array(
                      v.partial(
                        v.object({
                          description: v.pipe(v.string(), v.metadata({ examples: [''] })),
                          key: v.pipe(v.string(), v.metadata({ examples: ['my-sample-header'] })),
                          value: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Lorem ipsum dolor sit amet'] }),
                          ),
                        }),
                      ),
                    ),
                    method: v.pipe(v.string(), v.metadata({ examples: ['GET'] })),
                    url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://echo.getpostman.com/headers'] }),
                    ),
                  }),
                ),
                response: v.array(v.any()),
              }),
            ),
          ),
          variables: v.array(v.any()),
        }),
      ),
    }),
  ),
})

export const putCollectionsCollectionUidHandler = defineHandler({
  param: v.object({ collection_uid: v.string() }),
  json: v.partial(
    v.object({
      collection: v.partial(
        v.object({
          info: v.partial(
            v.object({
              _postman_id: v.pipe(
                v.string(),
                v.metadata({ examples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'] }),
              ),
              description: v.pipe(
                v.string(),
                v.metadata({ examples: ['This is just a sample collection.'] }),
              ),
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Collection {{$randomInt}}'] }),
              ),
              schema: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                  ],
                }),
              ),
            }),
          ),
          item: v.array(
            v.partial(
              v.object({
                item: v.array(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.metadata({ examples: ['Sample POST Request'] })),
                      request: v.partial(
                        v.object({
                          body: v.partial(
                            v.object({
                              mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                              raw: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['{"data": "123"}'] }),
                              ),
                            }),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['This is a sample POST Request'] }),
                          ),
                          header: v.array(
                            v.partial(
                              v.object({
                                key: v.pipe(v.string(), v.metadata({ examples: ['Content-Type'] })),
                                value: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['application/json'] }),
                                ),
                              }),
                            ),
                          ),
                          method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                          url: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['https://postman-echo.com/post'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['This is a folder'] })),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      collection: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sample Collection'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteCollectionsCollectionUidHandler = defineHandler({
  param: v.object({ collection_uid: v.string() }),
  response: v.partial(
    v.object({
      collection: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getEnvironmentsHandler = defineHandler({
  response: v.partial(
    v.object({
      environments: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['357668d2-84f1-2264-438b-113095359f80'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Postman Cloud API'] })),
            owner: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postEnvironmentsHandler = defineHandler({
  json: v.partial(
    v.object({
      environment: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Sample Environment Name (required)'] }),
          ),
          values: v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['variable_name_1'] })),
                value: v.pipe(v.string(), v.metadata({ examples: ['The value of the variable'] })),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      environment: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'] }),
          ),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Sample Environment Name (required)'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getEnvironmentsEnvironmentUidHandler = defineHandler({
  param: v.object({ environment_uid: v.string() }),
  response: v.partial(
    v.object({
      environment: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Postman Cloud API.template'] })),
          values: v.array(
            v.partial(
              v.object({
                enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                hovered: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                key: v.pipe(v.string(), v.metadata({ examples: ['postman_api_key'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['text'] })),
                value: v.pipe(v.string(), v.metadata({ examples: [''] })),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const putEnvironmentsEnvironmentUidHandler = defineHandler({
  param: v.object({ environment_uid: v.string() }),
  json: v.partial(
    v.object({
      environment: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['New Name'] })),
          values: v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['name'] })),
                value: v.pipe(v.string(), v.metadata({ examples: ['Bruce Wayne'] })),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      environment: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['357668d2-84f1-2264-438b-113095359f80'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New Name'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['631643-357668d2-84f1-2264-438b-113095359f80'] }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteEnvironmentsEnvironmentUidHandler = defineHandler({
  param: v.object({ environment_uid: v.string() }),
  response: v.partial(
    v.object({
      environment: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postImportExportedHandler = defineHandler({
  response: v.partial(
    v.object({
      collections: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postImportOpenapiHandler = defineHandler({
  json: v.partial(
    v.object({
      input: v.partial(
        v.object({
          info: v.partial(
            v.object({
              license: v.partial(
                v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['MIT'] })) }),
              ),
              title: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
              version: v.pipe(v.string(), v.metadata({ examples: ['1.0.0'] })),
            }),
          ),
          openapi: v.pipe(v.string(), v.metadata({ examples: ['3.0.0'] })),
          paths: v.partial(
            v.object({
              '/pets': v.partial(
                v.object({
                  get: v.partial(
                    v.object({
                      operationId: v.pipe(v.string(), v.metadata({ examples: ['listPets'] })),
                      parameters: v.array(
                        v.partial(
                          v.object({
                            description: v.pipe(v.string(), v.metadata({ examples: ['limit'] })),
                            in: v.pipe(v.string(), v.metadata({ examples: ['query'] })),
                            name: v.pipe(v.string(), v.metadata({ examples: ['limit'] })),
                            required: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                            schema: v.partial(
                              v.object({
                                format: v.pipe(v.string(), v.metadata({ examples: ['int32'] })),
                                type: v.pipe(v.string(), v.metadata({ examples: ['integer'] })),
                              }),
                            ),
                          }),
                        ),
                      ),
                      responses: v.partial(
                        v.object({
                          default: v.partial(
                            v.object({
                              content: v.partial(
                                v.object({
                                  'application/json': v.partial(
                                    v.object({
                                      schema: v.partial(
                                        v.object({
                                          properties: v.partial(
                                            v.object({
                                              code: v.partial(
                                                v.object({
                                                  format: v.pipe(
                                                    v.string(),
                                                    v.metadata({ examples: ['int32'] }),
                                                  ),
                                                  type: v.pipe(
                                                    v.string(),
                                                    v.metadata({ examples: ['integer'] }),
                                                  ),
                                                }),
                                              ),
                                              message: v.partial(
                                                v.object({
                                                  type: v.pipe(
                                                    v.string(),
                                                    v.metadata({ examples: ['string'] }),
                                                  ),
                                                }),
                                              ),
                                            }),
                                          ),
                                          required: v.array(
                                            v.pipe(v.string(), v.metadata({ examples: ['code'] })),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['unexpected error'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      summary: v.pipe(v.string(), v.metadata({ examples: ['List all pets'] })),
                    }),
                  ),
                }),
              ),
            }),
          ),
          servers: v.array(
            v.partial(
              v.object({
                url: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['http://petstore.swagger.io/v1'] }),
                ),
              }),
            ),
          ),
        }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: ['json'] })),
    }),
  ),
  response: v.partial(
    v.object({
      collections: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['b31be584-1b1e-4444-b581-761edf88fe77'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['Swagger Petstore'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getMeHandler = defineHandler({
  response: v.partial(
    v.object({
      operations: v.array(
        v.partial(
          v.object({
            limit: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['mock_usage'] })),
            overage: v.pipe(v.number(), v.metadata({ examples: [0] })),
            usage: v.pipe(v.number(), v.metadata({ examples: [2382] })),
          }),
        ),
      ),
      user: v.partial(
        v.object({
          avatar: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'],
            }),
          ),
          email: v.pipe(v.string(), v.metadata({ examples: ['janedoe@example.com'] })),
          fullName: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
          isPublic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          username: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
        }),
      ),
    }),
  ),
})

export const getMocksHandler = defineHandler({
  response: v.partial(
    v.object({
      mocks: v.array(
        v.partial(
          v.object({
            collection: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
            ),
            environment: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
            ),
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
            mockUrl: v.pipe(
              v.string(),
              v.metadata({
                examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
              }),
            ),
            owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postMocksHandler = defineHandler({
  json: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
          ),
          environment: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
          ),
          environment: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
          ),
          mockUrl: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
            }),
          ),
          owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getMocksMockUidHandler = defineHandler({
  param: v.object({ mock_uid: v.string() }),
  response: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'] }),
          ),
          environment: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'] }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
          ),
          mockUrl: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
            }),
          ),
          owner: v.pipe(v.string(), v.metadata({ examples: ['1679925'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
          ),
        }),
      ),
    }),
  ),
})

export const putMocksMockUidHandler = defineHandler({
  param: v.object({ mock_uid: v.string() }),
  json: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['example describing update mock description'] }),
          ),
          environment: v.pipe(
            v.string(),
            v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
          private: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          versionTag: v.pipe(
            v.string(),
            v.metadata({ examples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'] }),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.metadata({ examples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'] }),
          ),
          config: v.partial(
            v.object({
              headers: v.array(v.any()),
              matchBody: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              matchQueryParams: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              matchWildcards: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
          environment: v.pipe(
            v.string(),
            v.metadata({ examples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'] }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
          ),
          mockUrl: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io'],
            }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['My Mock Server'] })),
          owner: v.pipe(v.string(), v.metadata({ examples: ['11582779'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteMocksMockUidHandler = defineHandler({
  param: v.object({ mock_uid: v.string() }),
  response: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['0fca2246-c108-41f5-8454-cc032def329f'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postMocksMockUidPublishHandler = defineHandler({
  param: v.object({ mock_uid: v.string() }),
  response: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteMocksMockUidUnpublishHandler = defineHandler({
  param: v.object({ mock_uid: v.string() }),
  response: v.partial(
    v.object({
      mock: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getMonitorsHandler = defineHandler({
  response: v.partial(
    v.object({
      monitors: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'] }),
            ),
            name: v.pipe(
              v.string(),
              v.metadata({ examples: ['Batman & Sherlock Holmes Monitor'] }),
            ),
            owner: v.pipe(v.string(), v.metadata({ examples: ['5852'] })),
            uid: v.pipe(
              v.string(),
              v.metadata({ examples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postMonitorsHandler = defineHandler({
  json: v.partial(
    v.object({
      monitor: v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
          ),
          environment: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['This is a Monitor Name'] })),
          schedule: v.partial(
            v.object({
              cron: v.pipe(v.string(), v.metadata({ examples: ['0 0 * * *'] })),
              timezone: v.pipe(v.string(), v.metadata({ examples: ['Asia/Kolkata'] })),
            }),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      monitor: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Monitor Name'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getMonitorsMonitorUidHandler = defineHandler({
  param: v.object({ monitor_uid: v.string() }),
  response: v.partial(
    v.object({
      monitor: v.partial(
        v.object({
          collectionUid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
          ),
          distribution: v.array(v.any()),
          environmentUid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'] }),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
          ),
          lastRun: v.partial(
            v.object({
              finishedAt: v.pipe(
                v.string(),
                v.metadata({ examples: ['2020-03-25T15:45:31.340Z'] }),
              ),
              startedAt: v.pipe(v.string(), v.metadata({ examples: ['2020-03-25T15:45:29.218Z'] })),
              stats: v.partial(
                v.object({
                  assertions: v.partial(
                    v.object({
                      failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                      total: v.pipe(v.number(), v.metadata({ examples: [8] })),
                    }),
                  ),
                  requests: v.partial(
                    v.object({ total: v.pipe(v.number(), v.metadata({ examples: [4] })) }),
                  ),
                }),
              ),
              status: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
            }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Postman Echo Monitor'] })),
          notifications: v.partial(
            v.object({
              onError: v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['john.appleseed@example.com'] }),
                    ),
                  }),
                ),
              ),
              onFailure: v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['john.appleseed@example.com'] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          options: v.partial(
            v.object({
              followRedirects: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              requestDelay: v.pipe(v.number(), v.metadata({ examples: [0] })),
              requestTimeout: v.pipe(v.number(), v.metadata({ examples: [3000] })),
              strictSSL: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
          owner: v.pipe(v.string(), v.metadata({ examples: ['5852'] })),
          schedule: v.partial(
            v.object({
              cron: v.pipe(v.string(), v.metadata({ examples: ['0 0 * * * *'] })),
              nextRun: v.pipe(v.string(), v.metadata({ examples: ['2016-11-30T09:30:00.000Z'] })),
              timezone: v.pipe(v.string(), v.metadata({ examples: ['Asia/Calcutta'] })),
            }),
          ),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'] }),
          ),
        }),
      ),
    }),
  ),
})

export const putMonitorsMonitorUidHandler = defineHandler({
  param: v.object({ monitor_uid: v.string() }),
  json: v.partial(
    v.object({
      monitor: v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Updated Monitor Name'] })),
          schedule: v.partial(
            v.object({
              cron: v.pipe(v.string(), v.metadata({ examples: ['*/5 * * * *'] })),
              timezone: v.pipe(v.string(), v.metadata({ examples: ['America/Chicago'] })),
            }),
          ),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      monitor: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Updated Monitor Name'] })),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'] }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteMonitorsMonitorUidHandler = defineHandler({
  param: v.object({ monitor_uid: v.string() }),
  response: v.partial(
    v.object({
      monitor: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.metadata({ examples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postMonitorsMonitorUidRunHandler = defineHandler({
  param: v.object({ monitor_uid: v.string() }),
  response: v.partial(
    v.object({
      run: v.partial(
        v.object({
          executions: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.metadata({ examples: [1] })),
                item: v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'] }),
                    ),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Sample POST Request'] })),
                  }),
                ),
                request: v.partial(
                  v.object({
                    body: v.partial(
                      v.object({
                        contentLength: v.pipe(v.number(), v.metadata({ examples: [18] })),
                        mode: v.pipe(v.string(), v.metadata({ examples: ['raw'] })),
                      }),
                    ),
                    headers: v.partial(
                      v.object({
                        accept: v.pipe(v.string(), v.metadata({ examples: ['*/*'] })),
                        'accept-encoding': v.pipe(
                          v.string(),
                          v.metadata({ examples: ['gzip, deflate'] }),
                        ),
                        'content-length': v.pipe(v.number(), v.metadata({ examples: [18] })),
                        'content-type': v.pipe(
                          v.string(),
                          v.metadata({ examples: ['application/json'] }),
                        ),
                      }),
                    ),
                    method: v.pipe(v.string(), v.metadata({ examples: ['POST'] })),
                    timestamp: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2016-12-04T14:30:26.025Z'] }),
                    ),
                    url: v.pipe(v.string(), v.metadata({ examples: ['echo.getpostman.com/post'] })),
                  }),
                ),
                response: v.partial(
                  v.object({
                    body: v.partial(
                      v.object({
                        contentLength: v.pipe(v.number(), v.metadata({ examples: [298] })),
                      }),
                    ),
                    code: v.pipe(v.number(), v.metadata({ examples: [200] })),
                    headers: v.partial(
                      v.object({
                        connection: v.pipe(v.string(), v.metadata({ examples: ['keep-alive'] })),
                        'content-encoding': v.pipe(v.string(), v.metadata({ examples: ['gzip'] })),
                        'content-type': v.pipe(
                          v.string(),
                          v.metadata({ examples: ['application/json'] }),
                        ),
                        date: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Sun, 04 Dec 2016 14:30:26 GMT'] }),
                        ),
                        'transfer-encoding': v.pipe(
                          v.string(),
                          v.metadata({ examples: ['chunked'] }),
                        ),
                      }),
                    ),
                    responseSize: v.pipe(v.number(), v.metadata({ examples: [298] })),
                    responseTime: v.pipe(v.number(), v.metadata({ examples: [26] })),
                  }),
                ),
              }),
            ),
          ),
          failures: v.array(
            v.partial(
              v.object({
                assertion: v.partial(
                  v.object({
                    'Status code is 400': v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  }),
                ),
                executionId: v.pipe(v.number(), v.metadata({ examples: [2] })),
                message: v.pipe(
                  v.string(),
                  v.metadata({ examples: ["Expected 'Status code is 400' to be truthy"] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['AssertionError'] })),
              }),
            ),
          ),
          info: v.partial(
            v.object({
              collectionUid: v.pipe(
                v.string(),
                v.metadata({ examples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'] }),
              ),
              finishedAt: v.pipe(
                v.string(),
                v.metadata({ examples: ['2016-12-04T14:30:26.000Z'] }),
              ),
              jobId: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'] }),
              ),
              monitorId: v.pipe(
                v.string(),
                v.metadata({ examples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'] }),
              ),
              name: v.pipe(
                v.string(),
                v.metadata({ examples: ['Sample Collection monitor 1 #56'] }),
              ),
              startedAt: v.pipe(v.string(), v.metadata({ examples: ['2016-12-04T14:30:25.000Z'] })),
              status: v.pipe(v.string(), v.metadata({ examples: ['failed'] })),
            }),
          ),
          stats: v.partial(
            v.object({
              assertions: v.partial(
                v.object({
                  failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                  total: v.pipe(v.number(), v.metadata({ examples: [1] })),
                }),
              ),
              requests: v.partial(
                v.object({
                  failed: v.pipe(v.number(), v.metadata({ examples: [1] })),
                  total: v.pipe(v.number(), v.metadata({ examples: [3] })),
                }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postWebhooksHandler = defineHandler({
  query: v.partial(
    v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
  ),
  json: v.partial(
    v.object({
      webhook: v.partial(
        v.object({
          collection: v.pipe(v.string(), v.metadata({ examples: ['{{collection_id}}'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['{{webhook_name}}'] })),
        }),
      ),
    }),
  ),
})

export const getWorkspacesHandler = defineHandler({
  response: v.partial(
    v.object({
      workspaces: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.metadata({ examples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['My Workspace'] })),
            type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
          }),
        ),
      ),
    }),
  ),
})

export const postWorkspacesHandler = defineHandler({
  json: v.partial(
    v.object({
      workspace: v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                ),
              }),
            ),
          ),
          description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
          environments: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                ),
              }),
            ),
          ),
          mocks: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                ),
              }),
            ),
          ),
          monitors: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                ),
              }),
            ),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      workspace: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
        }),
      ),
    }),
  ),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({ workspace_id: v.string() }),
  response: v.partial(
    v.object({
      workspace: v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['7c31b469-bd43-4411-9283-6d397855ee0e'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Mock demo - collection'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'] }),
                ),
              }),
            ),
          ),
          description: v.pipe(v.string(), v.metadata({ examples: ['Demos.'] })),
          environments: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Mock demo - CNX'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'] }),
                ),
              }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Demo workspace'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['personal'] })),
        }),
      ),
    }),
  ),
})

export const putWorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({ workspace_id: v.string() }),
  json: v.partial(
    v.object({
      workspace: v.partial(
        v.object({
          collections: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['Straw hats'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'] }),
                ),
              }),
            ),
          ),
          description: v.pipe(v.string(), v.metadata({ examples: ['Some description'] })),
          environments: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['env'] })),
                uid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'] }),
                ),
              }),
            ),
          ),
          mocks: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'] }),
                ),
              }),
            ),
          ),
          monitors: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'] }),
                ),
              }),
            ),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace updated'] })),
        }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      workspace: v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.metadata({ examples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New Workspace'] })),
        }),
      ),
    }),
  ),
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({ workspace_id: v.string() }),
  response: v.partial(
    v.object({
      workspace: v.partial(
        v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['{{workspace_id}}'] })) }),
      ),
    }),
  ),
})
