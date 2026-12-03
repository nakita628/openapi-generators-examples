import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddOwnerParametersSchema,
  ApplicationCreateParametersSchema,
  ApplicationUpdateParametersSchema,
  CheckGroupMembershipParametersSchema,
  GetObjectsParametersSchema,
  GroupAddMemberParametersSchema,
  GroupCreateParametersSchema,
  GroupGetMemberGroupsParametersSchema,
  KeyCredentialsUpdateParametersSchema,
  OAuth2PermissionGrantSchema,
  PasswordCredentialsUpdateParametersSchema,
  ServicePrincipalCreateParametersSchema,
  ServicePrincipalUpdateParametersSchema,
  UserCreateParametersSchema,
  UserGetMemberGroupsParametersSchema,
  UserUpdateParametersSchema,
} from '../components'

export const tenantIdHandler = new Hono()
  .get(
    '/:tenantID/applications',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', ApplicationCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', ApplicationUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    tbValidator(
      'param',
      Type.Object({
        applicationObjectId: Type.String(),
        ownerObjectId: Type.String(),
        tenantID: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/owners',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/deletedApplications',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/deletedApplications/:applicationObjectId',
    tbValidator(
      'param',
      Type.Object({ applicationObjectId: Type.String(), tenantID: Type.String() }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/deletedApplications/:objectId/restore',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains/:domainName',
    tbValidator('param', Type.Object({ domainName: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/getObjectsByObjectIds',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', GetObjectsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', GroupCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:groupObjectId/$links/members',
    tbValidator('param', Type.Object({ groupObjectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', GroupAddMemberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    tbValidator(
      'param',
      Type.Object({
        groupObjectId: Type.String(),
        memberObjectId: Type.String(),
        tenantID: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/$links/owners',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId/$links/owners/:ownerObjectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String(),
        ownerObjectId: Type.String(),
        tenantID: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/getMemberGroups',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', GroupGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/members',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/owners',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/isMemberOf',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', CheckGroupMembershipParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me/ownedObjects',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/oauth2PermissionGrants',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/oauth2PermissionGrants',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', OAuth2PermissionGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/oauth2PermissionGrants/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ $filter: Type.Optional(Type.String()), 'api-version': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', ServicePrincipalCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', ServicePrincipalUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals/:objectId/$links/owners',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    tbValidator(
      'param',
      Type.Object({
        objectId: Type.String(),
        ownerObjectId: Type.String(),
        tenantID: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignments',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/owners',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipalsByAppId/:applicationID/objectId',
    tbValidator('param', Type.Object({ tenantID: Type.String(), applicationID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users',
    tbValidator('param', Type.Object({ tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', UserCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users/:objectId/getMemberGroups',
    tbValidator('param', Type.Object({ objectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', UserGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users/:upnOrObjectId',
    tbValidator('param', Type.Object({ upnOrObjectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/users/:upnOrObjectId',
    tbValidator('param', Type.Object({ upnOrObjectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/users/:upnOrObjectId',
    tbValidator('param', Type.Object({ upnOrObjectId: Type.String(), tenantID: Type.String() })),
    tbValidator('query', Type.Object({ 'api-version': Type.String() })),
    tbValidator('json', UserUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
