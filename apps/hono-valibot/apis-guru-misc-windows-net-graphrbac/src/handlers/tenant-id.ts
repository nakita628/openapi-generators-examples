import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ $filter: v.optional(v.string()), 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', ApplicationCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', ApplicationUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      v.object({
        applicationObjectId: v.string(),
        ownerObjectId: v.string(),
        tenantID: v.string(),
      }),
    ),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/owners',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/deletedApplications',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ $filter: v.optional(v.string()), 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/deletedApplications/:applicationObjectId',
    sValidator('param', v.object({ applicationObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/deletedApplications/:objectId/restore',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ $filter: v.optional(v.string()), 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains/:domainName',
    sValidator('param', v.object({ domainName: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/getObjectsByObjectIds',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', GetObjectsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ $filter: v.optional(v.string()), 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', GroupCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:groupObjectId/$links/members',
    sValidator('param', v.object({ groupObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', GroupAddMemberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    sValidator(
      'param',
      v.object({ groupObjectId: v.string(), memberObjectId: v.string(), tenantID: v.string() }),
    ),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/$links/owners',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      v.object({ objectId: v.string(), ownerObjectId: v.string(), tenantID: v.string() }),
    ),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/getMemberGroups',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', GroupGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/members',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/owners',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/isMemberOf',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', CheckGroupMembershipParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me/ownedObjects',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ $filter: v.optional(v.string()), 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', OAuth2PermissionGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/oauth2PermissionGrants/:objectId',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ $filter: v.optional(v.string()), 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', ServicePrincipalCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', ServicePrincipalUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals/:objectId/$links/owners',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      v.object({ objectId: v.string(), ownerObjectId: v.string(), tenantID: v.string() }),
    ),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignments',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/owners',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipalsByAppId/:applicationID/objectId',
    sValidator('param', v.object({ tenantID: v.string(), applicationID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator(
      'query',
      v.object({
        $filter: v.optional(v.string()),
        $expand: v.optional(v.string()),
        $top: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 999 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(999),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        'api-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users',
    sValidator('param', v.object({ tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', UserCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users/:objectId/getMemberGroups',
    sValidator('param', v.object({ objectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', UserGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', v.object({ upnOrObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', v.object({ upnOrObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', v.object({ upnOrObjectId: v.string(), tenantID: v.string() })),
    sValidator('query', v.object({ 'api-version': v.string() })),
    sValidator('json', UserUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
