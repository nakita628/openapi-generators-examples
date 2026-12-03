import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SecretsSchema } from '../components'

export const secretHandler = new Hono()
  .get(
    '/secret/',
    describeRoute({
      description: 'Get the list of all secrets without their value',
      operationId: 'getAllSecrets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getAllSecrets').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      secrets: Schema.Array(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description: 'The description of the secret to identify it more easily',
                            jsonSchemaExamples: ['Password of my super secret user account'],
                          }),
                          name: Schema.String.annotate({
                            description: 'The name of the secret used as a reference on the value',
                            jsonSchemaExamples: ['secret-password'],
                          }),
                        }),
                      ).annotate({ description: 'List of API version and status' }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Secrets information',
        },
      },
      summary: 'List all secrets',
      tags: ['🧩 Secret Management'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secret/',
    describeRoute({
      description: 'Add a secret',
      operationId: 'addSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('addSecret').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      secrets: Schema.Array(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description: 'The description of the secret to identify it more easily',
                            jsonSchemaExamples: ['Password of my super secret user account'],
                          }),
                          name: Schema.String.annotate({
                            description: 'The name of the secret used as a reference on the value',
                            jsonSchemaExamples: ['secret-password'],
                          }),
                        }),
                      ).annotate({ description: 'List of API version and status' }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Secrets information',
        },
      },
      summary: 'Create a secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('json', Schema.toStandardSchemaV1(SecretsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secret/',
    describeRoute({
      description: 'Update a secret and override the value, the name cannot be overridden',
      operationId: 'updateSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updateSecret').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      secrets: Schema.Array(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description: 'The description of the secret to identify it more easily',
                            jsonSchemaExamples: ['Password of my super secret user account'],
                          }),
                          name: Schema.String.annotate({
                            description: 'The name of the secret used as a reference on the value',
                            jsonSchemaExamples: ['secret-password'],
                          }),
                        }),
                      ).annotate({ description: 'List of API version and status' }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Secrets information',
        },
      },
      summary: 'Update a secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('json', Schema.toStandardSchemaV1(SecretsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secret/:name',
    describeRoute({
      description: 'Get one secret by his unique name',
      operationId: 'getSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getSecret').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      secrets: Schema.Array(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description: 'The description of the secret to identify it more easily',
                            jsonSchemaExamples: ['Password of my super secret user account'],
                          }),
                          name: Schema.String.annotate({
                            description: 'The name of the secret used as a reference on the value',
                            jsonSchemaExamples: ['secret-password'],
                          }),
                        }),
                      ).annotate({ description: 'List of API version and status' }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Secret information',
        },
      },
      summary: 'Get one secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secret/:name',
    describeRoute({
      description: 'Remove the secret by his unique name',
      operationId: 'deleteSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('deleteSecret').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      secrets: Schema.Array(
                        Schema.Struct({
                          description: Schema.String.annotate({
                            description: 'The description of the secret to identify it more easily',
                            jsonSchemaExamples: ['Password of my super secret user account'],
                          }),
                          name: Schema.String.annotate({
                            description: 'The name of the secret used as a reference on the value',
                            jsonSchemaExamples: ['secret-password'],
                          }),
                        }),
                      ).annotate({ description: 'List of API version and status' }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Secret information',
        },
      },
      summary: 'Delete a secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
