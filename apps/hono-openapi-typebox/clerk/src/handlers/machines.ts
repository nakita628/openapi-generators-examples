import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  ConflictResponse,
  MachineListResponse,
  MachineCreatedResponse,
  MachineResponse,
  MachineDeletedResponse,
  MachineSecretKeyResponse,
  MachineScopeResponse,
  MachineScopeDeletedResponse,
} from '../components'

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

export const machinesHandler = new Hono()
  .get(
    '/machines',
    describeRoute({
      operationId: 'ListMachines',
      summary: 'Get a list of machines for an instance',
      description:
        'This request returns the list of machines for an instance. The machines are\nordered by descending creation date (i.e. most recent machines will be\nreturned first)',
      tags: ['Machines'],
      responses: {
        '200': MachineListResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String({ default: '-created_at' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines',
    describeRoute({
      operationId: 'CreateMachine',
      summary: 'Create a machine',
      description: 'Creates a new machine.',
      tags: ['Machines'],
      responses: {
        '200': MachineCreatedResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The name of the machine',
          }),
          scoped_machines: Type.Optional(
            Type.Array(Type.String(), {
              maxItems: 150,
              description:
                'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
            }),
          ),
          default_token_ttl: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 315360000,
              description:
                'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
              default: 3600,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id',
    describeRoute({
      operationId: 'GetMachine',
      summary: 'Retrieve a machine',
      description: 'Returns the details of a machine.',
      tags: ['Machines'],
      responses: {
        '200': MachineResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ machine_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id',
    describeRoute({
      operationId: 'DeleteMachine',
      summary: 'Delete a machine',
      description: 'Deletes a machine.',
      tags: ['Machines'],
      responses: {
        '200': MachineDeletedResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ machine_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/machines/:machine_id',
    describeRoute({
      operationId: 'UpdateMachine',
      summary: 'Update a machine',
      description: 'Updates an existing machine.\nOnly the provided fields will be updated.',
      tags: ['Machines'],
      responses: {
        '200': MachineResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ machine_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'The name of the machine' }),
          ),
          default_token_ttl: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 315360000,
              description:
                'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/machines/:machine_id/secret_key',
    describeRoute({
      operationId: 'GetMachineSecretKey',
      summary: 'Retrieve a machine secret key',
      description: 'Returns the secret key for a machine.',
      tags: ['Machines'],
      responses: {
        '200': MachineSecretKeyResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ machine_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/secret_key/rotate',
    describeRoute({
      operationId: 'RotateMachineSecretKey',
      summary: "Rotate a machine's secret key",
      description:
        "Rotates the machine's secret key.\nWhen the secret key is rotated, make sure to update it in your machine/application.\nThe previous secret key will remain valid for the duration specified by the previous_token_ttl parameter.",
      tags: ['Machines'],
      responses: {
        '200': MachineSecretKeyResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ machine_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          previous_token_ttl: Type.Integer({
            minimum: 0,
            maximum: 28800,
            description:
              'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/machines/:machine_id/scopes',
    describeRoute({
      operationId: 'CreateMachineScope',
      summary: 'Create a machine scope',
      description:
        'Creates a new machine scope, allowing the specified machine to access another machine.\nMaximum of 150 scopes per machine.',
      tags: ['Machines'],
      responses: {
        '200': MachineScopeResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ machine_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          to_machine_id: Type.String({
            description: 'The ID of the machine that will be scoped to the current machine',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/machines/:machine_id/scopes/:other_machine_id',
    describeRoute({
      operationId: 'DeleteMachineScope',
      summary: 'Delete a machine scope',
      description: 'Deletes a machine scope, removing access from one machine to another.',
      tags: ['Machines'],
      responses: {
        '200': MachineScopeDeletedResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ machine_id: Type.String(), other_machine_id: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
