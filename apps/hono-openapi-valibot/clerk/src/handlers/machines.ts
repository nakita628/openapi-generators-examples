import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        query: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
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
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the machine'),
        ),
        scoped_machines: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(150)),
            v.description(
              'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
            ),
          ),
        ),
        default_token_ttl: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)), 3600),
          v.description(
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          ),
        ),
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
    validator('param', v.object({ machine_id: v.string() })),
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
    validator('param', v.object({ machine_id: v.string() })),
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
    validator('param', v.object({ machine_id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the machine'),
          ),
          default_token_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)),
            v.description(
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            ),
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
    validator('param', v.object({ machine_id: v.string() })),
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
    validator('param', v.object({ machine_id: v.string() })),
    validator(
      'json',
      v.object({
        previous_token_ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(28800)),
          v.description(
            'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          ),
        ),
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
    validator('param', v.object({ machine_id: v.string() })),
    validator(
      'json',
      v.object({
        to_machine_id: v.pipe(
          v.string(),
          v.description('The ID of the machine that will be scoped to the current machine'),
        ),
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
    validator('param', v.object({ machine_id: v.string(), other_machine_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
