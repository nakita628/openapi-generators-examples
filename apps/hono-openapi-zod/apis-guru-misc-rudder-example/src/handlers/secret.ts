import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z.literal('getAllSecrets').meta({ description: 'The id of the action' }),
                  data: z.object({
                    secrets: z
                      .array(
                        z.object({
                          description: z
                            .string()
                            .meta({
                              description:
                                'The description of the secret to identify it more easily',
                              examples: ['Password of my super secret user account'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description:
                                'The name of the secret used as a reference on the value',
                              examples: ['secret-password'],
                            }),
                        }),
                      )
                      .meta({ description: 'List of API version and status' }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('addSecret').meta({ description: 'The id of the action' }),
                  data: z.object({
                    secrets: z
                      .array(
                        z.object({
                          description: z
                            .string()
                            .meta({
                              description:
                                'The description of the secret to identify it more easily',
                              examples: ['Password of my super secret user account'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description:
                                'The name of the secret used as a reference on the value',
                              examples: ['secret-password'],
                            }),
                        }),
                      )
                      .meta({ description: 'List of API version and status' }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('updateSecret').meta({ description: 'The id of the action' }),
                  data: z.object({
                    secrets: z
                      .array(
                        z.object({
                          description: z
                            .string()
                            .meta({
                              description:
                                'The description of the secret to identify it more easily',
                              examples: ['Password of my super secret user account'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description:
                                'The name of the secret used as a reference on the value',
                              examples: ['secret-password'],
                            }),
                        }),
                      )
                      .meta({ description: 'List of API version and status' }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('getSecret').meta({ description: 'The id of the action' }),
                  data: z.object({
                    secrets: z
                      .array(
                        z.object({
                          description: z
                            .string()
                            .meta({
                              description:
                                'The description of the secret to identify it more easily',
                              examples: ['Password of my super secret user account'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description:
                                'The name of the secret used as a reference on the value',
                              examples: ['secret-password'],
                            }),
                        }),
                      )
                      .meta({ description: 'List of API version and status' }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator('param', z.object({ name: z.string() })),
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
                z.object({
                  action: z.literal('deleteSecret').meta({ description: 'The id of the action' }),
                  data: z.object({
                    secrets: z
                      .array(
                        z.object({
                          description: z
                            .string()
                            .meta({
                              description:
                                'The description of the secret to identify it more easily',
                              examples: ['Password of my super secret user account'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description:
                                'The name of the secret used as a reference on the value',
                              examples: ['secret-password'],
                            }),
                        }),
                      )
                      .meta({ description: 'List of API version and status' }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
