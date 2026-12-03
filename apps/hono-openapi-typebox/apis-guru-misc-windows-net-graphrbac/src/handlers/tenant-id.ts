import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ADGroupSchema,
  AddOwnerParametersSchema,
  AppRoleAssignmentListResultSchema,
  ApplicationSchema,
  ApplicationCreateParametersSchema,
  ApplicationListResultSchema,
  ApplicationUpdateParametersSchema,
  CheckGroupMembershipParametersSchema,
  CheckGroupMembershipResultSchema,
  DirectoryObjectListResultSchema,
  DomainSchema,
  DomainListResultSchema,
  GetObjectsParametersSchema,
  GraphErrorSchema,
  GroupAddMemberParametersSchema,
  GroupCreateParametersSchema,
  GroupGetMemberGroupsParametersSchema,
  GroupGetMemberGroupsResultSchema,
  GroupListResultSchema,
  KeyCredentialListResultSchema,
  KeyCredentialsUpdateParametersSchema,
  OAuth2PermissionGrantSchema,
  OAuth2PermissionGrantListResultSchema,
  PasswordCredentialListResultSchema,
  PasswordCredentialsUpdateParametersSchema,
  ServicePrincipalSchema,
  ServicePrincipalCreateParametersSchema,
  ServicePrincipalListResultSchema,
  ServicePrincipalObjectResultSchema,
  ServicePrincipalUpdateParametersSchema,
  UserSchema,
  UserCreateParametersSchema,
  UserGetMemberGroupsParametersSchema,
  UserGetMemberGroupsResultSchema,
  UserListResultSchema,
  UserUpdateParametersSchema,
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

export const tenantIdHandler = new Hono()
  .get(
    '/:tenantID/applications',
    describeRoute({
      description: 'Lists applications by filter parameters.',
      operationId: 'Applications_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApplicationListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Application'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications',
    describeRoute({
      description: 'Create a new application.',
      operationId: 'Applications_Create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: 'The application was created successfully.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Application'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(ApplicationCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId',
    describeRoute({
      description: 'Get an application by object ID.',
      operationId: 'Applications_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId',
    describeRoute({
      description: 'Delete an application.',
      operationId: 'Applications_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId',
    describeRoute({
      description: 'Update an existing application.',
      operationId: 'Applications_Patch',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(ApplicationUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    describeRoute({
      description: 'Add an owner to an application.',
      operationId: 'Applications_AddOwner',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ApplicationOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(AddOwnerParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    describeRoute({
      description: 'Remove a member from owners.',
      operationId: 'Applications_RemoveOwner',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ApplicationOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          applicationObjectId: Type.String(),
          ownerObjectId: Type.String(),
          tenantID: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    describeRoute({
      description: 'Get the keyCredentials associated with an application.',
      operationId: 'Applications_ListKeyCredentials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KeyCredentialListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(KeyCredentialListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ApplicationKeyCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    describeRoute({
      description: 'Update the keyCredentials associated with an application.',
      operationId: 'Applications_UpdateKeyCredentials',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ApplicationKeyCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(KeyCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/owners',
    describeRoute({
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      operationId: 'Applications_ListOwners',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      summary: 'Directory objects that are owners of the application.',
      tags: ['ApplicationOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    describeRoute({
      description: 'Get the passwordCredentials associated with an application.',
      operationId: 'Applications_ListPasswordCredentials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PasswordCredentialListResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(PasswordCredentialListResultSchema)),
            },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ApplicationPasswordCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    describeRoute({
      description: 'Update passwordCredentials associated with an application.',
      operationId: 'Applications_UpdatePasswordCredentials',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ApplicationPasswordCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(PasswordCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/deletedApplications',
    describeRoute({
      description: 'Gets a list of deleted applications in the directory.',
      operationId: 'DeletedApplications_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ApplicationListResultSchema)) },
          },
          description: 'The applications were retrieved successfully.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['deletedApplications'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/deletedApplications/:applicationObjectId',
    describeRoute({
      description: 'Hard-delete an application.',
      operationId: 'DeletedApplications_HardDelete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Application'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/deletedApplications/:objectId/restore',
    describeRoute({
      description: 'Restores the deleted application in the directory.',
      operationId: 'DeletedApplications_Restore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: 'The application was restored successfully.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['deletedApplications'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains',
    describeRoute({
      description: 'Gets a list of domains for the current tenant.',
      operationId: 'Domains_List',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainListResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DomainListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
      },
      tags: ['Domain'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains/:domainName',
    describeRoute({
      description: 'Gets a specific domain in the current tenant.',
      operationId: 'Domains_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DomainSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(DomainSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
      },
      tags: ['Domain'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ domainName: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/getObjectsByObjectIds',
    describeRoute({
      description:
        'Gets the directory objects specified in a list of object IDs. You can also specify which resource collections (users, groups, etc.) should be searched by specifying the optional types parameter.',
      operationId: 'Objects_GetObjectsByObjectIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
      },
      tags: ['Objects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(GetObjectsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups',
    describeRoute({
      description: 'Gets list of groups for the current tenant.',
      operationId: 'Groups_List',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupListResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GroupListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups',
    describeRoute({
      description: 'Create a group in the directory.',
      operationId: 'Groups_Create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ADGroupSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ADGroupSchema)) },
          },
          description: 'Created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(GroupCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:groupObjectId/$links/members',
    describeRoute({
      description: 'Add a member to a group.',
      operationId: 'Groups_AddMember',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupObjectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(GroupAddMemberParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    describeRoute({
      description: 'Remove a member from a group.',
      operationId: 'Groups_RemoveMember',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          groupObjectId: Type.String(),
          memberObjectId: Type.String(),
          tenantID: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId',
    describeRoute({
      description: 'Gets group information from the directory.',
      operationId: 'Groups_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ADGroupSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ADGroupSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId',
    describeRoute({
      description: 'Delete a group from the directory.',
      operationId: 'Groups_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/$links/owners',
    describeRoute({
      description: 'Add an owner to a group.',
      operationId: 'Groups_AddOwner',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['GroupsOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(AddOwnerParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId/$links/owners/:ownerObjectId',
    describeRoute({
      description: 'Remove a member from owners.',
      operationId: 'Groups_RemoveOwner',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['GroupsOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.String(),
          ownerObjectId: Type.String(),
          tenantID: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/getMemberGroups',
    describeRoute({
      description:
        'Gets a collection of object IDs of groups of which the specified group is a member.',
      operationId: 'Groups_GetMemberGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GroupGetMemberGroupsResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(GroupGetMemberGroupsResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(GroupGetMemberGroupsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/members',
    describeRoute({
      description: 'Gets the members of a group.',
      operationId: 'Groups_GetGroupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/owners',
    describeRoute({
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      operationId: 'Groups_ListOwners',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      summary: 'Directory objects that are owners of the group.',
      tags: ['GroupOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/isMemberOf',
    describeRoute({
      description:
        'Checks whether the specified user, group, contact, or service principal is a direct or transitive member of the specified group.',
      operationId: 'Groups_IsMemberOf',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckGroupMembershipResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(CheckGroupMembershipResultSchema)) },
          },
          description:
            'OK. Indicates success. Returns true if the user, contact, group, or service principal is a direct or a transitive member of the specified group; otherwise, false.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['Group'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(CheckGroupMembershipParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me',
    describeRoute({
      description: 'Gets the details for the currently logged-in user.',
      operationId: 'SignedInUser_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['SignedInUser'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me/ownedObjects',
    describeRoute({
      description: 'Get the list of directory objects that are owned by the user.',
      operationId: 'SignedInUser_ListOwnedObjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['SignedInUser'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/oauth2PermissionGrants',
    describeRoute({
      description: 'Queries OAuth2 permissions grants for the relevant SP ObjectId of an app.',
      operationId: 'OAuth2PermissionGrant_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuth2PermissionGrantListResultSchema)),
            },
          },
          description: 'OK. The operation was successful.',
        },
      },
      tags: ['OAuth2PermissionGrant_List'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/oauth2PermissionGrants',
    describeRoute({
      description: 'Grants OAuth2 permissions for the relevant resource Ids of an app.',
      operationId: 'OAuth2PermissionGrant_Create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuth2PermissionGrantSchema)),
            },
          },
          description: 'OK. The operation was successful.',
        },
      },
      tags: ['OAuth2PermissionGrant_Create'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(OAuth2PermissionGrantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/oauth2PermissionGrants/:objectId',
    describeRoute({
      description: 'Delete a OAuth2 permission grant for the relevant resource Ids of an app.',
      operationId: 'OAuth2PermissionGrant_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['OAuth2PermissionGrant_delete'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals',
    describeRoute({
      description: 'Gets a list of service principals from the current tenant.',
      operationId: 'ServicePrincipals_List',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServicePrincipalListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(ServicePrincipalListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipal'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals',
    describeRoute({
      description: 'Creates a service principal in the directory.',
      operationId: 'ServicePrincipals_Create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServicePrincipalSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ServicePrincipalSchema)) },
          },
          description: 'The service principal was created successfully.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipal'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(ServicePrincipalCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId',
    describeRoute({
      description:
        'Gets service principal information from the directory. Query by objectId or pass a filter to query by appId',
      operationId: 'ServicePrincipals_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServicePrincipalSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ServicePrincipalSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipal'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId',
    describeRoute({
      description: 'Deletes a service principal from the directory.',
      operationId: 'ServicePrincipals_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipal'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId',
    describeRoute({
      description: 'Updates a service principal in the directory.',
      operationId: 'ServicePrincipals_Update',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipal'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(ServicePrincipalUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals/:objectId/$links/owners',
    describeRoute({
      description: 'Add an owner to a service principal.',
      operationId: 'ServicePrincipals_AddOwner',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipalOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(AddOwnerParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    describeRoute({
      description: 'Remove a member from owners.',
      operationId: 'ServicePrincipals_RemoveOwner',
      responses: {
        '204': { description: 'No Content. Indicates success. No response body is returned.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipalOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Type.String(),
          ownerObjectId: Type.String(),
          tenantID: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo',
    describeRoute({
      operationId: 'ServicePrincipals_ListAppRoleAssignedTo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppRoleAssignmentListResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(AppRoleAssignmentListResultSchema)),
            },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      summary:
        'Principals (users, groups, and service principals) that are assigned to this service principal.',
      tags: ['ServicePrincipalAppRoleAssignedTo'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignments',
    describeRoute({
      operationId: 'ServicePrincipals_ListAppRoleAssignments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AppRoleAssignmentListResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(AppRoleAssignmentListResultSchema)),
            },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      summary: 'Applications that the service principal is assigned to.',
      tags: ['ServicePrincipalAppRoleAssignments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    describeRoute({
      description: 'Get the keyCredentials associated with the specified service principal.',
      operationId: 'ServicePrincipals_ListKeyCredentials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(KeyCredentialListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(KeyCredentialListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipalKeyCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    describeRoute({
      description: 'Update the keyCredentials associated with a service principal.',
      operationId: 'ServicePrincipals_UpdateKeyCredentials',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipalKeyCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(KeyCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/owners',
    describeRoute({
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      operationId: 'ServicePrincipals_ListOwners',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(DirectoryObjectListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      summary: 'Directory objects that are owners of this service principal.',
      tags: ['ServicePrincipalOwners'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    describeRoute({
      description: 'Gets the passwordCredentials associated with a service principal.',
      operationId: 'ServicePrincipals_ListPasswordCredentials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PasswordCredentialListResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(PasswordCredentialListResultSchema)),
            },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipalPasswordCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    describeRoute({
      description: 'Updates the passwordCredentials associated with a service principal.',
      operationId: 'ServicePrincipals_UpdatePasswordCredentials',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipalPasswordCredentials'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(PasswordCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipalsByAppId/:applicationID/objectId',
    describeRoute({
      description: 'Gets an object id for a given application id from the current tenant.',
      operationId: 'Applications_GetServicePrincipalsIdByAppId',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServicePrincipalObjectResultSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ServicePrincipalObjectResultSchema)),
            },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['ServicePrincipalsByAppId'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tenantID: Type.String(), applicationID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users',
    describeRoute({
      description: 'Gets list of users for the current tenant.',
      operationId: 'Users_List',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserListResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(UserListResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          $filter: Type.Optional(Type.String()),
          $expand: Type.Optional(Type.String()),
          $top: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 999,
                () => 'must be <= 999',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'api-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users',
    describeRoute({
      description: 'Create a new user.',
      operationId: 'Users_Create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'Created. Indicates success. The new user is returned in the response body.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['User'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tenantID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(UserCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users/:objectId/getMemberGroups',
    describeRoute({
      description:
        'Gets a collection that contains the object IDs of the groups of which the user is a member.',
      operationId: 'Users_GetMemberGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserGetMemberGroupsResultSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(UserGetMemberGroupsResultSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(UserGetMemberGroupsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users/:upnOrObjectId',
    describeRoute({
      description: 'Gets user information from the directory.',
      operationId: 'Users_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK. The operation was successful.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ upnOrObjectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/users/:upnOrObjectId',
    describeRoute({
      description: 'Delete a user.',
      operationId: 'Users_Delete',
      responses: {
        '204': { description: 'No Content' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ upnOrObjectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/users/:upnOrObjectId',
    describeRoute({
      description: 'Updates a user.',
      operationId: 'Users_Update',
      responses: {
        '204': { description: 'No Content.' },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(GraphErrorSchema)) },
          },
          description: 'Error response describing why the operation failed.',
        },
      },
      tags: ['User'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ upnOrObjectId: Type.String(), tenantID: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ 'api-version': Type.String() }))),
    validator('json', toStandardSchemaV1(UserUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
