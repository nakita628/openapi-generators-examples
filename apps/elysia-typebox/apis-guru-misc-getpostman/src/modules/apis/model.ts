import { t, type UnwrapSchema } from 'elysia'

export const ApisModel = {
  getAllApIsQuery: t.Object({
    workspace: t.Optional(t.String({ example: '{{workspaceId}}' })),
    since: t.Optional(t.String({ example: '{{since}}' })),
    until: t.Optional(t.String({ example: '{{until}}' })),
    createdBy: t.Optional(t.String({ example: '{{createdBy}}' })),
    updatedBy: t.Optional(t.String({ example: '{{updatedBy}}' })),
    isPublic: t.Optional(t.String({ example: '{{isPublic}}' })),
    name: t.Optional(t.String({ example: '{{name}}' })),
    summary: t.Optional(t.String({ example: '{{summary}}' })),
    description: t.Optional(t.String({ example: '{{description}}' })),
    sort: t.Optional(t.String({ example: '{{sort}}' })),
    direction: t.Optional(t.String({ example: '{{direction}}' })),
  }),
  createApiQuery: t.Object({ workspace: t.Optional(t.String({ example: '{{workspaceId}}' })) }),
  createApiBody: t.Object({
    api: t.Optional(
      t.Object({
        description: t.Optional(t.String({ example: 'This is description.' })),
        name: t.Optional(t.String({ example: 'Sync Service API' })),
        summary: t.Optional(t.String({ example: 'This is supposed to be a short summary.' })),
      }),
    ),
  }),
  createApiResponse200: t.Object({
    api: t.Optional(
      t.Object({
        createdAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
        createdBy: t.Optional(t.String({ example: '5665' })),
        description: t.Optional(
          t.String({ example: 'This is supposed to handle markdown *descriptions*.' }),
        ),
        id: t.Optional(t.String({ example: '387c2863-6ee3-4a56-8210-225f774edade' })),
        name: t.Optional(t.String({ example: 'Sync API' })),
        summary: t.Optional(t.String({ example: 'This is a summary' })),
        updatedAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
      }),
    ),
  }),
  singleApiParams: t.Object({ apiId: t.String() }),
  singleApiResponse200: t.Object({
    api: t.Optional(
      t.Object({
        createdAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
        createdBy: t.Optional(t.String({ example: '5665' })),
        description: t.Optional(
          t.String({ example: 'This is a description.This is a description.' }),
        ),
        id: t.Optional(t.String({ example: '387c2863-6ee3-4a56-8210-225f774edade' })),
        name: t.Optional(t.String({ example: 'Sync API' })),
        summary: t.Optional(t.String({ example: 'This is a summary' })),
        updatedAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
      }),
    ),
  }),
  updateAnApiParams: t.Object({ apiId: t.String() }),
  updateAnApiBody: t.Object({
    api: t.Optional(
      t.Object({
        description: t.Optional(t.String({ example: 'This is an updated Description' })),
        name: t.Optional(t.String({ example: 'New name' })),
      }),
    ),
  }),
  updateAnApiResponse200: t.Object({
    api: t.Optional(
      t.Object({
        createdAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
        createdBy: t.Optional(t.String({ example: '5665' })),
        description: t.Optional(t.String({ example: 'This is a description.' })),
        id: t.Optional(t.String({ example: '387c2863-6ee3-4a56-8210-225f774edade' })),
        name: t.Optional(t.String({ example: 'Sync API' })),
        summary: t.Optional(t.String({ example: 'This is a summary' })),
        updatedAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
      }),
    ),
  }),
  deleteAnApiParams: t.Object({ apiId: t.String() }),
  deleteAnApiResponse200: t.Object({
    api: t.Optional(
      t.Object({ id: t.Optional(t.String({ example: '387c2863-6ee3-4a56-8210-225f774edade' })) }),
    ),
  }),
  getAllApiVersionsParams: t.Object({ apiId: t.String() }),
  getAllApiVersionsResponse200: t.Object({
    versions: t.Optional(
      t.Array(
        t.Object({
          createdAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
          createdBy: t.Optional(t.String({ example: '5665' })),
          description: t.Optional(t.String({ example: 'Description' })),
          id: t.Optional(t.String({ example: '024660a6-c837-46ca-91d8-7e8dd7c669de' })),
          name: t.Optional(t.String({ example: '0.1' })),
          summary: t.Optional(t.String({ example: 'Summary' })),
          updatedAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
        }),
      ),
    ),
  }),
  createApiVersionParams: t.Object({ apiId: t.String() }),
  createApiVersionBody: t.Object({
    version: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: '1.0' })),
        source: t.Optional(
          t.Object({
            id: t.Optional(t.String({ example: '{{apiVersionId}}' })),
            relations: t.Optional(
              t.Object({
                documentation: t.Optional(t.Boolean({ example: true })),
                mock: t.Optional(t.Boolean({ example: true })),
                monitor: t.Optional(t.Boolean({ example: true })),
              }),
            ),
            schema: t.Optional(t.Boolean({ example: true })),
          }),
        ),
      }),
    ),
  }),
  createApiVersionResponse200: t.Object({
    version: t.Optional(
      t.Object({
        api: t.Optional(t.String({ example: '2b95d07c-8379-4bd1-924f-e7e1af185284' })),
        id: t.Optional(t.String({ example: 'd71cf403-c549-4c7c-9dc6-a6a105acf67c' })),
        name: t.Optional(t.String({ example: '1.0' })),
      }),
    ),
  }),
  getAnApiVersionParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getAnApiVersionResponse200: t.Object({
    version: t.Optional(
      t.Object({
        api: t.Optional(t.String({ example: '06e41ca3-8bea-4bc5-a726-70338b9f1940' })),
        createdAt: t.Optional(t.String({ example: '2019-07-21T16:31:15.000Z' })),
        createdBy: t.Optional(t.String({ example: '5665' })),
        id: t.Optional(t.String({ example: '03c17f53-7e2e-427d-b55a-006b244f29ff' })),
        name: t.Optional(t.String({ example: '0.1' })),
        schema: t.Optional(t.Array(t.String({ example: '3484cd1e-e00d-4c39-aea4-539663afe898' }))),
        updatedAt: t.Optional(t.String({ example: '2019-07-21T16:31:15.000Z' })),
        updatedBy: t.Optional(t.String({ example: '5665' })),
      }),
    ),
  }),
  updateAnApiVersionParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  updateAnApiVersionBody: t.Object({
    version: t.Optional(t.Object({ name: t.Optional(t.String({ example: '2.0' })) })),
  }),
  updateAnApiVersionResponse200: t.Object({
    version: t.Optional(
      t.Object({
        api: t.Optional(t.String({ example: '2b95d07c-8379-4bd1-924f-e7e1af185284' })),
        createdAt: t.Optional(t.String({ example: '2019-07-26T11:24:15.000Z' })),
        createdBy: t.Optional(t.String({ example: '12' })),
        id: t.Optional(t.String({ example: 'd71cf403-c549-4c7c-9dc6-a6a105acf67c' })),
        name: t.Optional(t.String({ example: '2.0' })),
        updatedAt: t.Optional(t.String({ example: '2019-08-09T09:27:36.000Z' })),
        updatedBy: t.Optional(t.String({ example: '5665' })),
      }),
    ),
  }),
  deleteAnApiVersionParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  deleteAnApiVersionResponse200: t.Object({
    version: t.Optional(
      t.Object({ id: t.Optional(t.String({ example: '03c17f53-7e2e-427d-b55a-006b244f29ff' })) }),
    ),
  }),
  getContractTestRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getContractTestRelationsResponse200: t.Object({
    contracttest: t.Optional(
      t.Array(
        t.Object({
          collectionId: t.Optional(
            t.String({ example: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745' }),
          ),
          id: t.Optional(t.String({ example: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2' })),
          name: t.Optional(t.String({ example: 'C test' })),
          updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
        }),
      ),
    ),
  }),
  getDocumentationRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getDocumentationRelationsResponse200: t.Object({
    documentation: t.Optional(
      t.Array(
        t.Object({
          collectionId: t.Optional(
            t.String({ example: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745' }),
          ),
          id: t.Optional(t.String({ example: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2' })),
          name: t.Optional(t.String({ example: 'C test' })),
          updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
        }),
      ),
    ),
  }),
  getEnvironmentRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getEnvironmentRelationsResponse200: t.Object({
    environment: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2' })),
          name: t.Optional(t.String({ example: 'C test' })),
          updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
        }),
      ),
    ),
  }),
  getIntegrationTestRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getIntegrationTestRelationsResponse200: t.Object({
    integrationtest: t.Optional(
      t.Array(
        t.Object({
          collectionId: t.Optional(
            t.String({ example: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745' }),
          ),
          id: t.Optional(t.String({ example: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2' })),
          name: t.Optional(t.String({ example: 'C test' })),
          updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
        }),
      ),
    ),
  }),
  getMonitorRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getMonitorRelationsResponse200: t.Object({
    monitor: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2' })),
          monitorId: t.Optional(
            t.String({ example: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745' }),
          ),
          name: t.Optional(t.String({ example: 'C test' })),
          updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
        }),
      ),
    ),
  }),
  getLinkedRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getLinkedRelationsResponse200: t.Object({
    relations: t.Optional(
      t.Object({
        contracttest: t.Optional(
          t.Object({
            '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': t.Optional(
              t.Object({
                id: t.Optional(t.String({ example: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2' })),
                name: t.Optional(t.String({ example: 'C test' })),
                updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
              }),
            ),
          }),
        ),
        integrationtest: t.Optional(
          t.Object({
            '521b0486-ab91-4d3a-9189-43c9380a0533': t.Optional(
              t.Object({
                id: t.Optional(t.String({ example: '521b0486-ab91-4d3a-9189-43c9380a0533' })),
                name: t.Optional(t.String({ example: 'C1' })),
                updatedAt: t.Optional(t.String({ example: '2019-08-29T11:40:39.000Z' })),
              }),
            ),
            'a236b715-e682-460b-97b6-c1db24f7612e': t.Optional(
              t.Object({
                id: t.Optional(t.String({ example: 'a236b715-e682-460b-97b6-c1db24f7612e' })),
                name: t.Optional(t.String({ example: 'C test' })),
                updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
              }),
            ),
          }),
        ),
        mock: t.Optional(
          t.Object({
            '4ccd755f-2c80-481b-a262-49b55e12f5e1': t.Optional(
              t.Object({
                id: t.Optional(t.String({ example: '4ccd755f-2c80-481b-a262-49b55e12f5e1' })),
                name: t.Optional(t.String({ example: 'Mock' })),
                updatedAt: t.Optional(t.String({ example: '2019-08-20T10:18:13.000Z' })),
                url: t.Optional(
                  t.String({
                    example: 'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
  }),
  createRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  createRelationsBody: t.Object({
    contracttest: t.Optional(t.Array(t.String({ example: 'collection-uid-1' }))),
    documentation: t.Optional(t.Array(t.String({ example: 'collection-uid-3' }))),
    mock: t.Optional(t.Array(t.String({ example: 'mock-uid-1' }))),
    testsuite: t.Optional(t.Array(t.String({ example: 'collection-uid-1' }))),
  }),
  createRelationsResponse200: t.Object({
    contracttest: t.Optional(
      t.Array(t.String({ example: '5bcece87-ca4b-4e75-a967-2a6845626164' })),
    ),
    documentation: t.Optional(
      t.Array(t.String({ example: '2084eba6-a17b-4751-8f03-ea60f30ba19c' })),
    ),
    testsuite: t.Optional(t.Array(t.String({ example: 'e525fa71-035e-4620-acda-ce878524f1e7' }))),
  }),
  createSchemaParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  createSchemaBody: t.Object({
    schema: t.Optional(
      t.Object({
        language: t.Optional(t.String({ example: 'yaml' })),
        schema: t.Optional(
          t.String({
            example:
              '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
          }),
        ),
        type: t.Optional(t.String({ example: 'openapi3' })),
      }),
    ),
  }),
  createSchemaResponse200: t.Object({
    schema: t.Optional(
      t.Object({
        apiVersion: t.Optional(t.String({ example: 'ad810c39-df60-434e-a76f-a2192cd8d81f' })),
        createdAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
        createdBy: t.Optional(t.String({ example: '5665' })),
        id: t.Optional(t.String({ example: 'e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822' })),
        language: t.Optional(t.String({ example: 'yaml' })),
        type: t.Optional(t.String({ example: 'openapi3' })),
        updateBy: t.Optional(t.String({ example: '5665' })),
        updatedAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
      }),
    ),
  }),
  getSchemaParams: t.Object({ apiId: t.String(), apiVersionId: t.String(), schemaId: t.String() }),
  getSchemaResponse200: t.Object({
    schema: t.Optional(
      t.Object({
        apiVersion: t.Optional(t.String({ example: 'ad810c39-df60-434e-a76f-a2192cd8d81f' })),
        createdAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
        createdBy: t.Optional(t.String({ example: '5665' })),
        id: t.Optional(t.String({ example: 'e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822' })),
        language: t.Optional(t.String({ example: 'yaml' })),
        type: t.Optional(t.String({ example: 'openapi3' })),
        updateBy: t.Optional(t.String({ example: '5665' })),
        updatedAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
      }),
    ),
  }),
  updateSchemaParams: t.Object({
    apiId: t.String(),
    apiVersionId: t.String(),
    schemaId: t.String(),
  }),
  updateSchemaBody: t.Object({
    schema: t.Optional(
      t.Object({
        language: t.Optional(t.String({ example: 'json' })),
        schema: t.Optional(
          t.String({
            example:
              '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
          }),
        ),
        type: t.Optional(t.String({ example: 'openapi3' })),
      }),
    ),
  }),
  updateSchemaResponse200: t.Object({
    schema: t.Optional(
      t.Object({
        apiVersion: t.Optional(t.String({ example: 'ad810c39-df60-434e-a76f-a2192cd8d81f' })),
        createdAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
        createdBy: t.Optional(t.String({ example: '5665' })),
        id: t.Optional(t.String({ example: 'e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822' })),
        language: t.Optional(t.String({ example: 'yaml' })),
        type: t.Optional(t.String({ example: 'openapi3' })),
        updateBy: t.Optional(t.String({ example: '5665' })),
        updatedAt: t.Optional(t.String({ example: '2019-02-12 19:34:49' })),
      }),
    ),
  }),
  createCollectionFromSchemaParams: t.Object({
    apiId: t.String(),
    apiVersionId: t.String(),
    schemaId: t.String(),
  }),
  createCollectionFromSchemaQuery: t.Object({
    workspace: t.Optional(t.String({ example: '{{workspaceId}}' })),
  }),
  createCollectionFromSchemaBody: t.Object({
    name: t.Optional(t.String({ example: 'My generated collection' })),
    relations: t.Optional(
      t.Array(t.Object({ type: t.Optional(t.String({ example: 'contracttest' })) })),
    ),
  }),
  createCollectionFromSchemaResponse200: t.Object({
    collection: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: 'e6b0d46a-8722-4f42-ab86-f5f473187ddf' })),
        uid: t.Optional(t.String({ example: '112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf' })),
      }),
    ),
    relations: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '4b40f06a-5a6a-448f-bfcd-a6dbcb68da22' })),
          type: t.Optional(t.String({ example: 'contracttest' })),
        }),
      ),
    ),
  }),
  getTestSuiteRelationsParams: t.Object({ apiId: t.String(), apiVersionId: t.String() }),
  getTestSuiteRelationsResponse200: t.Object({
    testsuite: t.Optional(
      t.Array(
        t.Object({
          collectionId: t.Optional(
            t.String({ example: '7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745' }),
          ),
          id: t.Optional(t.String({ example: '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2' })),
          name: t.Optional(t.String({ example: 'C test' })),
          updatedAt: t.Optional(t.String({ example: '2019-08-29T10:18:11.000Z' })),
        }),
      ),
    ),
  }),
  syncRelationsWithSchemaParams: t.Object({
    apiId: t.String({ example: '{{apiId}}' }),
    apiVersionId: t.String({ example: '{{apiVersionId}}' }),
    entityType: t.String({ example: '{{entityType}}' }),
    entityId: t.String({ example: '{{entityId}}' }),
  }),
  syncRelationsWithSchemaResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
  syncRelationsWithSchemaResponse400: t.Object({
    error: t.Optional(
      t.Object({
        message: t.Optional(
          t.String({
            example: 'Unable to validate. Only the OpenAPI 3.0 schema format is supported.',
          }),
        ),
        name: t.Optional(t.String({ example: 'validationFailed' })),
      }),
    ),
  }),
} as const

export type ApisModel = { [k in keyof typeof ApisModel]: UnwrapSchema<(typeof ApisModel)[k]> }
