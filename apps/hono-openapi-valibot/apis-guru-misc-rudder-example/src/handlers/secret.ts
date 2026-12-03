import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(v.literal('getAllSecrets'), v.description('The id of the action')),
                  data: v.object({
                    secrets: v.pipe(
                      v.array(
                        v.object({
                          description: v.pipe(
                            v.string(),
                            v.description(
                              'The description of the secret to identify it more easily',
                            ),
                            v.metadata({ examples: ['Password of my super secret user account'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the secret used as a reference on the value',
                            ),
                            v.metadata({ examples: ['secret-password'] }),
                          ),
                        }),
                      ),
                      v.description('List of API version and status'),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('addSecret'), v.description('The id of the action')),
                  data: v.object({
                    secrets: v.pipe(
                      v.array(
                        v.object({
                          description: v.pipe(
                            v.string(),
                            v.description(
                              'The description of the secret to identify it more easily',
                            ),
                            v.metadata({ examples: ['Password of my super secret user account'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the secret used as a reference on the value',
                            ),
                            v.metadata({ examples: ['secret-password'] }),
                          ),
                        }),
                      ),
                      v.description('List of API version and status'),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('updateSecret'), v.description('The id of the action')),
                  data: v.object({
                    secrets: v.pipe(
                      v.array(
                        v.object({
                          description: v.pipe(
                            v.string(),
                            v.description(
                              'The description of the secret to identify it more easily',
                            ),
                            v.metadata({ examples: ['Password of my super secret user account'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the secret used as a reference on the value',
                            ),
                            v.metadata({ examples: ['secret-password'] }),
                          ),
                        }),
                      ),
                      v.description('List of API version and status'),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('getSecret'), v.description('The id of the action')),
                  data: v.object({
                    secrets: v.pipe(
                      v.array(
                        v.object({
                          description: v.pipe(
                            v.string(),
                            v.description(
                              'The description of the secret to identify it more easily',
                            ),
                            v.metadata({ examples: ['Password of my super secret user account'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the secret used as a reference on the value',
                            ),
                            v.metadata({ examples: ['secret-password'] }),
                          ),
                        }),
                      ),
                      v.description('List of API version and status'),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator('param', v.object({ name: v.string() })),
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
                v.object({
                  action: v.pipe(v.literal('deleteSecret'), v.description('The id of the action')),
                  data: v.object({
                    secrets: v.pipe(
                      v.array(
                        v.object({
                          description: v.pipe(
                            v.string(),
                            v.description(
                              'The description of the secret to identify it more easily',
                            ),
                            v.metadata({ examples: ['Password of my super secret user account'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the secret used as a reference on the value',
                            ),
                            v.metadata({ examples: ['secret-password'] }),
                          ),
                        }),
                      ),
                      v.description('List of API version and status'),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
