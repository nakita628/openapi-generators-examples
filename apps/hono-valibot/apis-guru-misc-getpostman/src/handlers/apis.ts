import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apisHandler = new Hono()
  .get(
    '/apis',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis',
    sValidator(
      'query',
      v.partial(
        v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/apis/:apiId', sValidator('param', v.object({ apiId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/apis/:apiId',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/apis/:apiId', sValidator('param', v.object({ apiId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/apis/:apiId/versions', sValidator('param', v.object({ apiId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/:apiId/versions',
    sValidator('param', v.object({ apiId: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          version: v.partial(
            v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['2.0'] })) }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/:apiId/versions/:apiVersionId',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/contracttest',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/documentation',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/environment',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/integrationtest',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/monitor',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/relations',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          contracttest: v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-1'] }))),
          documentation: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['collection-uid-3'] })),
          ),
          mock: v.array(v.pipe(v.string(), v.metadata({ examples: ['mock-uid-1'] }))),
          testsuite: v.array(v.pipe(v.string(), v.metadata({ examples: ['collection-uid-1'] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), apiVersionId: v.string(), schemaId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId',
    sValidator(
      'param',
      v.object({ apiId: v.string(), apiVersionId: v.string(), schemaId: v.string() }),
    ),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/:apiId/versions/:apiVersionId/schemas/:schemaId/collections',
    sValidator(
      'param',
      v.object({ apiId: v.string(), apiVersionId: v.string(), schemaId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ workspace: v.pipe(v.string(), v.metadata({ examples: ['{{workspaceId}}'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['My generated collection'] })),
          relations: v.array(
            v.partial(
              v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['contracttest'] })) }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/:apiId/versions/:apiVersionId/testsuite',
    sValidator('param', v.object({ apiId: v.string(), apiVersionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/:apiId/versions/:apiVersionId/:entityType/:entityId/syncWithSchema',
    sValidator(
      'param',
      v.object({
        apiId: v.pipe(v.string(), v.metadata({ examples: ['{{apiId}}'] })),
        apiVersionId: v.pipe(v.string(), v.metadata({ examples: ['{{apiVersionId}}'] })),
        entityType: v.pipe(v.string(), v.metadata({ examples: ['{{entityType}}'] })),
        entityId: v.pipe(v.string(), v.metadata({ examples: ['{{entityId}}'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
