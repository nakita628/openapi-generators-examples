import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
      }),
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
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'The name of the machine' }),
        scoped_machines: z
          .array(z.string())
          .max(150)
          .meta({
            description:
              'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
          })
          .exactOptional(),
        default_token_ttl: z
          .int()
          .min(1)
          .max(315360000)
          .default(3600)
          .meta({
            description:
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ machine_id: z.string() })),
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
    validator('param', z.object({ machine_id: z.string() })),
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
    validator('param', z.object({ machine_id: z.string() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of the machine' })
          .exactOptional(),
        default_token_ttl: z
          .int()
          .min(1)
          .max(315360000)
          .meta({
            description:
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          })
          .exactOptional(),
      }),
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
    validator('param', z.object({ machine_id: z.string() })),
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
    validator('param', z.object({ machine_id: z.string() })),
    validator(
      'json',
      z.object({
        previous_token_ttl: z
          .int()
          .min(0)
          .max(28800)
          .meta({
            description:
              'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          }),
      }),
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
    validator('param', z.object({ machine_id: z.string() })),
    validator(
      'json',
      z.object({
        to_machine_id: z
          .string()
          .meta({
            description: 'The ID of the machine that will be scoped to the current machine',
          }),
      }),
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
    validator('param', z.object({ machine_id: z.string(), other_machine_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
