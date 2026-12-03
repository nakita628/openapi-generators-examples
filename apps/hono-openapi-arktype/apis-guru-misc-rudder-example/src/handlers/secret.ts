import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  action: type("'getAllSecrets'").describe('The id of the action'),
                  data: type({
                    secrets: type(
                      type({
                        description: type('string').describe(
                          'The description of the secret to identify it more easily',
                        ),
                        name: type('string').describe(
                          'The name of the secret used as a reference on the value',
                        ),
                      }),
                    )
                      .array()
                      .describe('List of API version and status'),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'addSecret'").describe('The id of the action'),
                  data: type({
                    secrets: type(
                      type({
                        description: type('string').describe(
                          'The description of the secret to identify it more easily',
                        ),
                        name: type('string').describe(
                          'The name of the secret used as a reference on the value',
                        ),
                      }),
                    )
                      .array()
                      .describe('List of API version and status'),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Secrets information',
        },
      },
      summary: 'Create a secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('json', SecretsSchema),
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
                type({
                  action: type("'updateSecret'").describe('The id of the action'),
                  data: type({
                    secrets: type(
                      type({
                        description: type('string').describe(
                          'The description of the secret to identify it more easily',
                        ),
                        name: type('string').describe(
                          'The name of the secret used as a reference on the value',
                        ),
                      }),
                    )
                      .array()
                      .describe('List of API version and status'),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Secrets information',
        },
      },
      summary: 'Update a secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('json', SecretsSchema),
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
                type({
                  action: type("'getSecret'").describe('The id of the action'),
                  data: type({
                    secrets: type(
                      type({
                        description: type('string').describe(
                          'The description of the secret to identify it more easily',
                        ),
                        name: type('string').describe(
                          'The name of the secret used as a reference on the value',
                        ),
                      }),
                    )
                      .array()
                      .describe('List of API version and status'),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Secret information',
        },
      },
      summary: 'Get one secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('param', type({ name: 'string' })),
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
                type({
                  action: type("'deleteSecret'").describe('The id of the action'),
                  data: type({
                    secrets: type(
                      type({
                        description: type('string').describe(
                          'The description of the secret to identify it more easily',
                        ),
                        name: type('string').describe(
                          'The name of the secret used as a reference on the value',
                        ),
                      }),
                    )
                      .array()
                      .describe('List of API version and status'),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Secret information',
        },
      },
      summary: 'Delete a secret',
      tags: ['🧩 Secret Management'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
