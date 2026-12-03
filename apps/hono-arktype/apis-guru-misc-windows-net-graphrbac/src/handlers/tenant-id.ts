import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ '$filter?': 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', ApplicationCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', ApplicationUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      type({ applicationObjectId: 'string', ownerObjectId: 'string', tenantID: 'string' }),
    ),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/owners',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/deletedApplications',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ '$filter?': 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/deletedApplications/:applicationObjectId',
    sValidator('param', type({ applicationObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/deletedApplications/:objectId/restore',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ '$filter?': 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains/:domainName',
    sValidator('param', type({ domainName: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/getObjectsByObjectIds',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', GetObjectsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ '$filter?': 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', GroupCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:groupObjectId/$links/members',
    sValidator('param', type({ groupObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', GroupAddMemberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    sValidator(
      'param',
      type({ groupObjectId: 'string', memberObjectId: 'string', tenantID: 'string' }),
    ),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/$links/owners',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId/$links/owners/:ownerObjectId',
    sValidator('param', type({ objectId: 'string', ownerObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/getMemberGroups',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', GroupGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/members',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/owners',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/isMemberOf',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', CheckGroupMembershipParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me/ownedObjects',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ '$filter?': 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', OAuth2PermissionGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/oauth2PermissionGrants/:objectId',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ '$filter?': 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', ServicePrincipalCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', ServicePrincipalUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals/:objectId/$links/owners',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    sValidator('param', type({ objectId: 'string', ownerObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignments',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/owners',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipalsByAppId/:applicationID/objectId',
    sValidator('param', type({ tenantID: 'string', applicationID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator(
      'query',
      type({
        '$filter?': 'string',
        '$expand?': 'string',
        '$top?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 999'),
        'api-version': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users',
    sValidator('param', type({ tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', UserCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users/:objectId/getMemberGroups',
    sValidator('param', type({ objectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', UserGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', type({ upnOrObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', type({ upnOrObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', type({ upnOrObjectId: 'string', tenantID: 'string' })),
    sValidator('query', type({ 'api-version': 'string' })),
    sValidator('json', UserUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
