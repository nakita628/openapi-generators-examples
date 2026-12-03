import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  ReassignmentMappingsSchema,
  RoleSetSchema,
  RoleSetItemSchema,
  RoleSetMigrationSchema,
  RoleSetsSchema,
} from '../../components/schemas'
import { RoleSetsModel } from './model'

export const roleSets = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    ReassignmentMappings: ReassignmentMappingsSchema,
    RoleSet: RoleSetSchema,
    RoleSetItem: RoleSetItemSchema,
    RoleSetMigration: RoleSetMigrationSchema,
    RoleSets: RoleSetsSchema,
  })
  .get('/role_sets', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoleSetsModel.ListRoleSetsQuery,
    response: {
      200: 'RoleSets',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Role Sets'],
      summary: 'Get a list of role sets',
      description:
        'Returns a list of role sets for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe role sets are ordered by descending creation date by default.',
      operationId: 'ListRoleSets',
    },
  })
  .post('/role_sets', ({ body }) => { throw new Error('Not implemented') }, {
    body: RoleSetsModel.CreateRoleSetBody,
    response: {
      200: 'RoleSet',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      402: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Role Sets'],
      summary: 'Create a role set',
      description:
        "Creates a new role set with the given name and roles.\nThe key must be unique for the instance and start with the 'role_set:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou must provide at least one role and specify a default role key and creator role key.",
      operationId: 'CreateRoleSet',
    },
  })
  .get('/role_sets/:role_set_key_or_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoleSetsModel.GetRoleSetParams,
    response: { 200: 'RoleSet', 401: 'ClerkErrors', 403: 'ClerkErrors', 404: 'ClerkErrors' },
    detail: {
      tags: ['Role Sets'],
      summary: 'Retrieve a role set',
      description: 'Retrieves an existing role set by its key or ID.',
      operationId: 'GetRoleSet',
    },
  })
  .patch('/role_sets/:role_set_key_or_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoleSetsModel.UpdateRoleSetParams,
    body: RoleSetsModel.UpdateRoleSetBody,
    response: {
      200: 'RoleSet',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Role Sets'],
      summary: 'Update a role set',
      description:
        'Updates an existing role set.\nYou can update the name, key, description, type, default role, or creator role.\nAll parameters are optional - you can update only the fields you want to change.',
      operationId: 'UpdateRoleSet',
    },
  })
  .post('/role_sets/:role_set_key_or_id/replace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoleSetsModel.ReplaceRoleSetParams,
    body: RoleSetsModel.ReplaceRoleSetBody,
    response: {
      200: 'DeletedObject',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Role Sets'],
      summary: 'Replace a role set',
      description:
        'Replaces a role set with another role set. This is functionally equivalent to deleting\nthe role set but allows for atomic replacement with migration support.\nOrganizations using this role set will be migrated to the destination role set.',
      operationId: 'ReplaceRoleSet',
    },
  })
  .post('/role_sets/:role_set_key_or_id/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoleSetsModel.AddRolesToRoleSetParams,
    body: RoleSetsModel.AddRolesToRoleSetBody,
    response: {
      200: 'RoleSet',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Role Sets'],
      summary: 'Add roles to a role set',
      description:
        'Adds one or more roles to an existing role set.\nYou can optionally update the default role or creator role when adding new roles.',
      operationId: 'AddRolesToRoleSet',
    },
  })
  .post('/role_sets/:role_set_key_or_id/roles/replace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoleSetsModel.ReplaceRoleInRoleSetParams,
    body: RoleSetsModel.ReplaceRoleInRoleSetBody,
    response: {
      200: 'RoleSet',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Role Sets'],
      summary: 'Replace a role in a role set',
      description:
        'Replaces a role in a role set with another role. This atomically removes\nthe source role and reassigns any members to the destination role.',
      operationId: 'ReplaceRoleInRoleSet',
    },
  })
