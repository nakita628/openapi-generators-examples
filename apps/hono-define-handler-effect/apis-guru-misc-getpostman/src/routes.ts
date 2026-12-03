import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getApisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      summary: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{summary}}'] })),
      description: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{description}}'] }),
      ),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{sort}}'] })),
      direction: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{direction}}'] }),
      ),
    }),
  ),
})

export const postApisHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(
        Schema.Struct({
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['This is supposed to handle markdown *descriptions*.'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] })),
          summary: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getApisApiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(
        Schema.Struct({
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['This is a description.This is a description.'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] })),
          summary: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
        }),
      ),
    }),
  ),
})

export const putApisApiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This is an updated Description'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['New name'] })),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(
        Schema.Struct({
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This is a description.'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sync API'] })),
          summary: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This is a summary'] }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteApisApiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['387c2863-6ee3-4a56-8210-225f774edade'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      versions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            createdAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
            ),
            createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
            description: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Description'] }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['024660a6-c837-46ca-91d8-7e8dd7c669de'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1'] })),
            summary: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Summary'] }),
            ),
            updatedAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postApisApiIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
                  mock: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
                  monitor: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
                }),
              ),
              schema: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0'] })),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['06e41ca3-8bea-4bc5-a726-70338b9f1940'],
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-07-21T16:31:15.000Z'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.1'] })),
          schema: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                jsonSchemaExamples: ['3484cd1e-e00d-4c39-aea4-539663afe898'],
              }),
            ),
          ),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-07-21T16:31:15.000Z'] }),
          ),
          updatedBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
        }),
      ),
    }),
  ),
})

export const putApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.0'] })),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.Struct({
          api: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2b95d07c-8379-4bd1-924f-e7e1af185284'],
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-07-26T11:24:15.000Z'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12'] })),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['d71cf403-c549-4c7c-9dc6-a6a105acf67c'],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.0'] })),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-08-09T09:27:36.000Z'] }),
          ),
          updatedBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
        }),
      ),
    }),
  ),
})

export const deleteApisApiIdVersionsApiVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['03c17f53-7e2e-427d-b55a-006b244f29ff'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdContracttestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contracttest: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collectionId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C test'] })),
            updatedAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdDocumentationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentation: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collectionId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C test'] })),
            updatedAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdEnvironmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C test'] })),
            updatedAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdIntegrationtestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      integrationtest: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collectionId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C test'] })),
            updatedAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdMonitorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitor: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
              }),
            ),
            monitorId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C test'] })),
            updatedAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdRelationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      relations: Schema.optionalKey(
        Schema.Struct({
          contracttest: Schema.optionalKey(
            Schema.Struct({
              '2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2': Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                  ),
                  updatedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
                  ),
                }),
              ),
            }),
          ),
          integrationtest: Schema.optionalKey(
            Schema.Struct({
              '521b0486-ab91-4d3a-9189-43c9380a0533': Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['521b0486-ab91-4d3a-9189-43c9380a0533'],
                    }),
                  ),
                  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C1'] })),
                  updatedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T11:40:39.000Z'] }),
                  ),
                }),
              ),
              'a236b715-e682-460b-97b6-c1db24f7612e': Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['a236b715-e682-460b-97b6-c1db24f7612e'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['C test'] }),
                  ),
                  updatedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
                  ),
                }),
              ),
            }),
          ),
          mock: Schema.optionalKey(
            Schema.Struct({
              '4ccd755f-2c80-481b-a262-49b55e12f5e1': Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['4ccd755f-2c80-481b-a262-49b55e12f5e1'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Mock'] }),
                  ),
                  updatedAt: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['2019-08-20T10:18:13.000Z'] }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'https://4ccd755f-2c80-481b-a262-49b55e12f5e1.mock-beta.pstmn.io',
                      ],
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      contracttest: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['5bcece87-ca4b-4e75-a967-2a6845626164'] }),
        ),
      ),
      documentation: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['2084eba6-a17b-4751-8f03-ea60f30ba19c'] }),
        ),
      ),
      testsuite: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['e525fa71-035e-4620-acda-ce878524f1e7'] }),
        ),
      ),
    }),
  ),
})

export const postApisApiIdVersionsApiVersionIdSchemasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      schema: Schema.optionalKey(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yaml'] })),
          schema: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
              ],
            }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] })),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      schema: Schema.optionalKey(
        Schema.Struct({
          apiVersion: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
            }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yaml'] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] })),
          updateBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String, schemaId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      schema: Schema.optionalKey(
        Schema.Struct({
          apiVersion: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
            }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yaml'] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] })),
          updateBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
        }),
      ),
    }),
  ),
})

export const putApisApiIdVersionsApiVersionIdSchemasSchemaIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String, schemaId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      schema: Schema.optionalKey(
        Schema.Struct({
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['json'] })),
          schema: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '{\n  "openapi": "3.0.0",\n  "info": null,\n  "version": "v1.0",\n  "title": "APi",\n  "servers": [\n    {\n      "url": "http://localhost:3000"\n    }\n  ],\n  "paths": {\n    "/user": {\n      "get": {\n        "summary": "Returns details about a particular user",\n        "operationId": "listUser",\n        "tags": [\n          "user"\n        ],\n        "parameters": [\n          {\n            "name": "id",\n            "in": "query",\n            "description": "ID of the user",\n            "required": true,\n            "schema": {\n              "type": "integer",\n              "format": "int32"\n            }\n          }\n        ],\n        "responses": {\n          "200": {\n            "description": "Details about a user by ID",\n            "headers": {\n              "x-next": {\n                "description": "A link to the next page of responses",\n                "schema": {\n                  "type": "string"\n                }\n              }\n            },\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/User\\\\\'"\n                }\n              }\n            }\n          },\n          "default": {\n            "description": "Unexpected error",\n            "content": {\n              "application/json": {\n                "schema": {\n                  "$ref": "\\\\\'#/components/schemas/Error\\\\\'"\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  },\n  "components": {\n    "schemas": {\n      "User": {\n        "type": "object",\n        "required": [\n          "id",\n          "name"\n        ],\n        "properties": {\n          "id": {\n            "type": "integer",\n            "format": "int64"\n          },\n          "name": {\n            "type": "string"\n          },\n          "tag": {\n            "type": "string"\n          }\n        }\n      },\n      "Error": {\n        "type": "object",\n        "required": [\n          "code",\n          "message"\n        ],\n        "properties": {\n          "code": {\n            "type": "integer",\n            "format": "int32"\n          },\n          "message": {\n            "type": "string"\n          }\n        }\n      }\n    }\n  }\n}',
              ],
            }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] })),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      schema: Schema.optionalKey(
        Schema.Struct({
          apiVersion: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ad810c39-df60-434e-a76f-a2192cd8d81f'],
            }),
          ),
          createdAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
          createdBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e3b3a0b7-34d5-4fc5-83e0-118bd9e8c822'],
            }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yaml'] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['openapi3'] })),
          updateBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5665'] })),
          updatedAt: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2019-02-12 19:34:49'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String, schemaId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{workspaceId}}'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e6b0d46a-8722-4f42-ab86-f5f473187ddf'],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['112098-e6b0d46a-8722-4f42-ab86-f5f473187ddf'],
            }),
          ),
        }),
      ),
      relations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['4b40f06a-5a6a-448f-bfcd-a6dbcb68da22'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contracttest'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getApisApiIdVersionsApiVersionIdTestsuiteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ apiId: Schema.String, apiVersionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      testsuite: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collectionId: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['7732157-a8bcd149-2b01-4b4c-8c14-c7d05be77745'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2a9b8fa8-88b7-4b86-8372-8e3f6f6e07f2'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C test'] })),
            updatedAt: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2019-08-29T10:18:11.000Z'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchemaHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        apiId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiId}}'] }),
        apiVersionId: Schema.String.annotate({ jsonSchemaExamples: ['{{apiVersionId}}'] }),
        entityType: Schema.String.annotate({ jsonSchemaExamples: ['{{entityType}}'] }),
        entityId: Schema.String.annotate({ jsonSchemaExamples: ['{{entityId}}'] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    ),
  })

export const getCollectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collections: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['dac5eac9-148d-a32e-b76b-3edee9da28f7'],
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Cloud API'] })),
            owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['631643'] })),
            uid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['631643-dac5eac9-148d-a32e-b76b-3edee9da28f7'],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['This is just a sample collection.'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Sample Collection {{$randomInt}}'],
                }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                  ],
                }),
              ),
            }),
          ),
          item: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                item: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                      ),
                      request: Schema.optionalKey(
                        Schema.Struct({
                          body: Schema.optionalKey(
                            Schema.Struct({
                              mode: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                              ),
                              raw: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['{"data": "123"}'] }),
                              ),
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['This is a sample POST Request'],
                            }),
                          ),
                          header: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                key: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['Content-Type'] }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['application/json'],
                                  }),
                                ),
                              }),
                            ),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['https://postman-echo.com/post'],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['This is a folder'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['2412a72c-1d8e-491b-aced-93809c0e94e9'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sample Collection'] }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-2412a72c-1d8e-491b-aced-93809c0e94e9'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postCollectionsForkCollectionUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Fork name'] })),
    }),
  ),
})

export const postCollectionsMergeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      destination: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{destination_collection_uid}}'] }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{source_collection_uid}}'] }),
      ),
      strategy: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['deleteSource'] }),
      ),
    }),
  ),
})

export const getCollectionsCollectionUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              _postman_id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['f2e66c2e-5297-e4a5-739e-20cbb90900e3'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'This is a sample collection that makes a tiny request to Postman Echo service to get the list of request headers sent by a HTTP client.',
                  ],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sample Collection'] }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://schema.getpostman.com/json/collection/v2.0.0/collection.json',
                  ],
                }),
              ),
            }),
          ),
          item: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                event: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      listen: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['test'] }),
                      ),
                      script: Schema.optionalKey(
                        Schema.Struct({
                          exec: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'var responseJSON;\ntry {\n    tests["Body contains headers"] = responseBody.has("headers");\n    responseJSON = JSON.parse(responseBody);\n    tests["Header contains host"] = "host" in responseJSON.headers;\n    tests["Header contains test parameter sent as part of request header"] = "my-sample-header" in responseJSON.headers;\n}\ncatch (e) { }\n\n\n\n',
                              ],
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['text/javascript'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['82ee981b-e19f-962a-401e-ea34ebfb4848'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Request Headers'] }),
                ),
                request: Schema.optionalKey(
                  Schema.Struct({
                    body: Schema.optionalKey(
                      Schema.Struct({
                        formdata: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        mode: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['formdata'] }),
                        ),
                      }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: [''] }),
                    ),
                    header: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          description: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [''] }),
                          ),
                          key: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['my-sample-header'] }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['Lorem ipsum dolor sit amet'],
                            }),
                          ),
                        }),
                      ),
                    ),
                    method: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['GET'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://echo.getpostman.com/headers'],
                      }),
                    ),
                  }),
                ),
                response: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              }),
            ),
          ),
          variables: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        }),
      ),
    }),
  ),
})

export const putCollectionsCollectionUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              _postman_id: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['174bad7c-07e3-45f3-914f-36cf84e5586f'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['This is just a sample collection.'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Sample Collection {{$randomInt}}'],
                }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
                  ],
                }),
              ),
            }),
          ),
          item: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                item: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                      ),
                      request: Schema.optionalKey(
                        Schema.Struct({
                          body: Schema.optionalKey(
                            Schema.Struct({
                              mode: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                              ),
                              raw: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['{"data": "123"}'] }),
                              ),
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['This is a sample POST Request'],
                            }),
                          ),
                          header: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                key: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['Content-Type'] }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.String.annotate({
                                    jsonSchemaExamples: ['application/json'],
                                  }),
                                ),
                              }),
                            ),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['https://postman-echo.com/post'],
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['This is a folder'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sample Collection'] }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteCollectionsCollectionUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collection: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['a14c6da7-afba-4a84-bf22-4febbaaced6c'],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-a14c6da7-afba-4a84-bf22-4febbaaced6c'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getEnvironmentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      environments: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['357668d2-84f1-2264-438b-113095359f80'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Postman Cloud API'] }),
            ),
            owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['631643'] })),
            uid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['631643-357668d2-84f1-2264-438b-113095359f80'],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postEnvironmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sample Environment Name (required)'] }),
          ),
          values: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['variable_name_1'] }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['The value of the variable'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['f158266e-306b-4702-a2b9-e4ede7878b7a'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sample Environment Name (required)'] }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5665-f158266e-306b-4702-a2b9-e4ede7878b7a'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getEnvironmentsEnvironmentUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['84a119b6-f4b1-9120-5f11-a73b17818d70'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Postman Cloud API.template'] }),
          ),
          values: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
                hovered: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                ),
                key: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['postman_api_key'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['text'] })),
                value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const putEnvironmentsEnvironmentUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment_uid: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['New Name'] })),
          values: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['name'] })),
                value: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Bruce Wayne'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['357668d2-84f1-2264-438b-113095359f80'],
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['New Name'] })),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['631643-357668d2-84f1-2264-438b-113095359f80'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteEnvironmentsEnvironmentUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      environment: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-4dfb28a4-9a6c-4ce4-b31a-17c26a8b2cce'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postImportExportedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collections: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['b31be584-1b1e-4444-b581-761edf88fe77'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
            ),
            uid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postImportOpenapiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      input: Schema.optionalKey(
        Schema.Struct({
          info: Schema.optionalKey(
            Schema.Struct({
              license: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MIT'] })),
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
              ),
              version: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] }),
              ),
            }),
          ),
          openapi: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.0.0'] })),
          paths: Schema.optionalKey(
            Schema.Struct({
              '/pets': Schema.optionalKey(
                Schema.Struct({
                  get: Schema.optionalKey(
                    Schema.Struct({
                      operationId: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['listPets'] }),
                      ),
                      parameters: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            description: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['limit'] }),
                            ),
                            in: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['query'] }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['limit'] }),
                            ),
                            required: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                            ),
                            schema: Schema.optionalKey(
                              Schema.Struct({
                                format: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['int32'] }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['integer'] }),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                      responses: Schema.optionalKey(
                        Schema.Struct({
                          default: Schema.optionalKey(
                            Schema.Struct({
                              content: Schema.optionalKey(
                                Schema.Struct({
                                  'application/json': Schema.optionalKey(
                                    Schema.Struct({
                                      schema: Schema.optionalKey(
                                        Schema.Struct({
                                          properties: Schema.optionalKey(
                                            Schema.Struct({
                                              code: Schema.optionalKey(
                                                Schema.Struct({
                                                  format: Schema.optionalKey(
                                                    Schema.String.annotate({
                                                      jsonSchemaExamples: ['int32'],
                                                    }),
                                                  ),
                                                  type: Schema.optionalKey(
                                                    Schema.String.annotate({
                                                      jsonSchemaExamples: ['integer'],
                                                    }),
                                                  ),
                                                }),
                                              ),
                                              message: Schema.optionalKey(
                                                Schema.Struct({
                                                  type: Schema.optionalKey(
                                                    Schema.String.annotate({
                                                      jsonSchemaExamples: ['string'],
                                                    }),
                                                  ),
                                                }),
                                              ),
                                            }),
                                          ),
                                          required: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.String.annotate({
                                                jsonSchemaExamples: ['code'],
                                              }),
                                            ),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['unexpected error'],
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      summary: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['List all pets'] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          servers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                url: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['http://petstore.swagger.io/v1'] }),
                ),
              }),
            ),
          ),
        }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['json'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      collections: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['b31be584-1b1e-4444-b581-761edf88fe77'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Swagger Petstore'] }),
            ),
            uid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['2282-b31be584-1b1e-4444-b581-761edf88fe77'],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      operations: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000000] })),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['mock_usage'] }),
            ),
            overage: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
            usage: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2382] })),
          }),
        ),
      ),
      user: Schema.optionalKey(
        Schema.Struct({
          avatar: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6',
              ],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['janedoe@example.com'] }),
          ),
          fullName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['631643'] })),
          isPublic: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] })),
        }),
      ),
    }),
  ),
})

export const getMocksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mocks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            collection: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
              }),
            ),
            environment: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
              }),
            ),
            mockUrl: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
              }),
            ),
            owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1679925'] })),
            uid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postMocksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
            }),
          ),
          mockUrl: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
            }),
          ),
          owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1679925'] })),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getMocksMockUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-39fee52f-b806-3ffa-1173-00a6f5b183dc'],
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-0b9e9f15-3208-a2b1-22e0-d58392f01524'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
            }),
          ),
          mockUrl: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://0fca2246-c108-41f5-8454-cc032def329f.mock.pstmn.io'],
            }),
          ),
          owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1679925'] })),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const putMocksMockUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['example describing update mock description'],
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Mock Server'] }),
          ),
          private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          versionTag: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['abf07d3d-f8ec-47d4-8015-9fe83078b4ec'],
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['11582779-fd6797e2-de6b-4699-975c-85290e4c2499'],
            }),
          ),
          config: Schema.optionalKey(
            Schema.Struct({
              headers: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              matchBody: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              matchQueryParams: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              matchWildcards: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['11582779-ac1b6608-deb7-4c05-9d48-ee775aabfc19'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
            }),
          ),
          mockUrl: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://06040138-dd6b-4cce-9a02-7e1c1ab59723.mock.pstmn.io'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Mock Server'] }),
          ),
          owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['11582779'] })),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['11582779-06040138-dd6b-4cce-9a02-7e1c1ab59723'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteMocksMockUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['0fca2246-c108-41f5-8454-cc032def329f'],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1679925-0fca2246-c108-41f5-8454-cc032def329f'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postMocksMockUidPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteMocksMockUidUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ mock_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mock: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['06040138-dd6b-4cce-9a02-7e1c1ab59723'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getMonitorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['1e6b6c77-2031-42d0-9948-76d7251b2dd1'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Batman & Sherlock Holmes Monitor'] }),
            ),
            owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5852'] })),
            uid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['5852-1e6b6c77-2031-42d0-9948-76d7251b2dd1'],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postMonitorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitor: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'],
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['This is a Monitor Name'] }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              cron: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['0 0 * * *'] }),
              ),
              timezone: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Asia/Kolkata'] }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitor: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1e6b6dfd-7ba4-4590-9ee1-5948102d7797'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Monitor Name'] }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-1e6b6dfd-7ba4-4590-9ee1-5948102d7797'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getMonitorsMonitorUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitor: Schema.optionalKey(
        Schema.Struct({
          collectionUid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'],
            }),
          ),
          distribution: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          environmentUid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5851-8d05dd85-222c-1452-553b-e76a531b71ed'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'],
            }),
          ),
          lastRun: Schema.optionalKey(
            Schema.Struct({
              finishedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2020-03-25T15:45:31.340Z'] }),
              ),
              startedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2020-03-25T15:45:29.218Z'] }),
              ),
              stats: Schema.optionalKey(
                Schema.Struct({
                  assertions: Schema.optionalKey(
                    Schema.Struct({
                      failed: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                      ),
                      total: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [8] }),
                      ),
                    }),
                  ),
                  requests: Schema.optionalKey(
                    Schema.Struct({
                      total: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [4] }),
                      ),
                    }),
                  ),
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['failed'] }),
              ),
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Postman Echo Monitor'] }),
          ),
          notifications: Schema.optionalKey(
            Schema.Struct({
              onError: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['john.appleseed@example.com'],
                      }),
                    ),
                  }),
                ),
              ),
              onFailure: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['john.appleseed@example.com'],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          options: Schema.optionalKey(
            Schema.Struct({
              followRedirects: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
              requestDelay: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
              requestTimeout: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [3000] }),
              ),
              strictSSL: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
            }),
          ),
          owner: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5852'] })),
          schedule: Schema.optionalKey(
            Schema.Struct({
              cron: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['0 0 * * * *'] }),
              ),
              nextRun: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2016-11-30T09:30:00.000Z'] }),
              ),
              timezone: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Asia/Calcutta'] }),
              ),
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-1e6b6cc1-c760-48e0-968f-4bfaeeae9af1'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const putMonitorsMonitorUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitor: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Updated Monitor Name'] }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              cron: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['*/5 * * * *'] }),
              ),
              timezone: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['America/Chicago'] }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitor: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1e6b6e2a-c2ad-4090-b750-0df4e6624352'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Updated Monitor Name'] }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-1e6b6e2a-c2ad-4090-b750-0df4e6624352'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteMonitorsMonitorUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitor: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'],
            }),
          ),
          uid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5852-1e6b8957-35f9-42a0-8d2f-f03d7085b3d2'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postMonitorsMonitorUidRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      run: Schema.optionalKey(
        Schema.Struct({
          executions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                item: Schema.optionalKey(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['b5e8d7dd-909c-4ba7-aef4-8609bc50b586'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Sample POST Request'] }),
                    ),
                  }),
                ),
                request: Schema.optionalKey(
                  Schema.Struct({
                    body: Schema.optionalKey(
                      Schema.Struct({
                        contentLength: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [18] }),
                        ),
                        mode: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['raw'] }),
                        ),
                      }),
                    ),
                    headers: Schema.optionalKey(
                      Schema.Struct({
                        accept: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['*/*'] }),
                        ),
                        'accept-encoding': Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['gzip, deflate'] }),
                        ),
                        'content-length': Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [18] }),
                        ),
                        'content-type': Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
                        ),
                      }),
                    ),
                    method: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['POST'] }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2016-12-04T14:30:26.025Z'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['echo.getpostman.com/post'] }),
                    ),
                  }),
                ),
                response: Schema.optionalKey(
                  Schema.Struct({
                    body: Schema.optionalKey(
                      Schema.Struct({
                        contentLength: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [298] }),
                        ),
                      }),
                    ),
                    code: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [200] })),
                    headers: Schema.optionalKey(
                      Schema.Struct({
                        connection: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['keep-alive'] }),
                        ),
                        'content-encoding': Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['gzip'] }),
                        ),
                        'content-type': Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
                        ),
                        date: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['Sun, 04 Dec 2016 14:30:26 GMT'],
                          }),
                        ),
                        'transfer-encoding': Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['chunked'] }),
                        ),
                      }),
                    ),
                    responseSize: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [298] }),
                    ),
                    responseTime: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [26] }),
                    ),
                  }),
                ),
              }),
            ),
          ),
          failures: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                assertion: Schema.optionalKey(
                  Schema.Struct({
                    'Status code is 400': Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                  }),
                ),
                executionId: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                ),
                message: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ["Expected 'Status code is 400' to be truthy"],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['AssertionError'] }),
                ),
              }),
            ),
          ),
          info: Schema.optionalKey(
            Schema.Struct({
              collectionUid: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-1d3daef4-2037-4584-ab86-bafd8c8f8a55'],
                }),
              ),
              finishedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2016-12-04T14:30:26.000Z'] }),
              ),
              jobId: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1e6ba2e3-1aaf-4c10-bd5f-905943284b2a'],
                }),
              ),
              monitorId: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['1e6b8970-fd13-4480-b011-b3b3e3cd271d'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Sample Collection monitor 1 #56'] }),
              ),
              startedAt: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2016-12-04T14:30:25.000Z'] }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['failed'] }),
              ),
            }),
          ),
          stats: Schema.optionalKey(
            Schema.Struct({
              assertions: Schema.optionalKey(
                Schema.Struct({
                  failed: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                  total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                }),
              ),
              requests: Schema.optionalKey(
                Schema.Struct({
                  failed: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
                  total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3] })),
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhook: Schema.optionalKey(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{collection_id}}'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{webhook_name}}'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getWorkspacesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaces: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['4e6d34c2-cfdb-4b33-8868-12a875bebda3'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['My Workspace'] }),
            ),
            type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['personal'] })),
          }),
        ),
      ),
    }),
  ),
})

export const postWorkspacesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.Struct({
          collections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Straw hats'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                  }),
                ),
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Some description'] }),
          ),
          environments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['env'] })),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                  }),
                ),
              }),
            ),
          ),
          mocks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'],
                  }),
                ),
              }),
            ),
          ),
          monitors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'],
                  }),
                ),
              }),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['New Workspace'] }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['personal'] })),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['New Workspace'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.Struct({
          collections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['7c31b469-bd43-4411-9283-6d397855ee0e'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Mock demo - collection'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1234-7c31b469-bd43-4411-9283-6d397855ee0e'],
                  }),
                ),
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Demos.'] }),
          ),
          environments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['423fd955-a9c8-47cd-9ab0-09a6a575c4be'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Mock demo - CNX'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1234-423fd955-a9c8-47cd-9ab0-09a6a575c4be'],
                  }),
                ),
              }),
            ),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['f8801e9e-03a4-4c7b-b31e-5db5cd771696'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Demo workspace'] }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['personal'] })),
        }),
      ),
    }),
  ),
})

export const putWorkspacesWorkspaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.Struct({
          collections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Straw hats'] }),
                ),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['8154-e1fc3c38-a0b8-44a3-bd44-d753a96b2e9d'],
                  }),
                ),
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Some description'] }),
          ),
          environments: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                  }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['env'] })),
                uid: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['8154-83a1aaa2-a204-4bd8-9b92-4d486918906b'],
                  }),
                ),
              }),
            ),
          ),
          mocks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['cda672ef-1375-40e9-baee-e20ece8d7b65'],
                  }),
                ),
              }),
            ),
          ),
          monitors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['1e889bd2-3862-4be0-b2c2-9b1fe9673aec'],
                  }),
                ),
              }),
            ),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['New Workspace updated'] }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['cfbcd9bf-cc8b-4d6f-b8ef-440a3e49e29f'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['New Workspace'] }),
          ),
        }),
      ),
    }),
  ),
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspace: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{workspace_id}}'] }),
          ),
        }),
      ),
    }),
  ),
})
