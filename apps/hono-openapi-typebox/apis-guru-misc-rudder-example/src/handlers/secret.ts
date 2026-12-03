import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SecretsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getAllSecrets', { description: 'The id of the action' }),
                    data: Type.Object({
                      secrets: Type.Array(
                        Type.Object({
                          description: Type.String({
                            description: 'The description of the secret to identify it more easily',
                            examples: ['Password of my super secret user account'],
                          }),
                          name: Type.String({
                            description: 'The name of the secret used as a reference on the value',
                            examples: ['secret-password'],
                          }),
                        }),
                        { description: 'List of API version and status' },
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('addSecret', { description: 'The id of the action' }),
                    data: Type.Object({
                      secrets: Type.Array(
                        Type.Object({
                          description: Type.String({
                            description: 'The description of the secret to identify it more easily',
                            examples: ['Password of my super secret user account'],
                          }),
                          name: Type.String({
                            description: 'The name of the secret used as a reference on the value',
                            examples: ['secret-password'],
                          }),
                        }),
                        { description: 'List of API version and status' },
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('json', toStandardSchemaV1(SecretsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updateSecret', { description: 'The id of the action' }),
                    data: Type.Object({
                      secrets: Type.Array(
                        Type.Object({
                          description: Type.String({
                            description: 'The description of the secret to identify it more easily',
                            examples: ['Password of my super secret user account'],
                          }),
                          name: Type.String({
                            description: 'The name of the secret used as a reference on the value',
                            examples: ['secret-password'],
                          }),
                        }),
                        { description: 'List of API version and status' },
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('json', toStandardSchemaV1(SecretsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getSecret', { description: 'The id of the action' }),
                    data: Type.Object({
                      secrets: Type.Array(
                        Type.Object({
                          description: Type.String({
                            description: 'The description of the secret to identify it more easily',
                            examples: ['Password of my super secret user account'],
                          }),
                          name: Type.String({
                            description: 'The name of the secret used as a reference on the value',
                            examples: ['secret-password'],
                          }),
                        }),
                        { description: 'List of API version and status' },
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('deleteSecret', { description: 'The id of the action' }),
                    data: Type.Object({
                      secrets: Type.Array(
                        Type.Object({
                          description: Type.String({
                            description: 'The description of the secret to identify it more easily',
                            examples: ['Password of my super secret user account'],
                          }),
                          name: Type.String({
                            description: 'The name of the secret used as a reference on the value',
                            examples: ['secret-password'],
                          }),
                        }),
                        { description: 'List of API version and status' },
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
