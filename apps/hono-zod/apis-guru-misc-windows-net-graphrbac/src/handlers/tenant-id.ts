import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator(
      'query',
      z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', ApplicationCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', ApplicationUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      z.object({
        applicationObjectId: z.string(),
        ownerObjectId: z.string(),
        tenantID: z.string(),
      }),
    ),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/owners',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/deletedApplications',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator(
      'query',
      z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/deletedApplications/:applicationObjectId',
    sValidator('param', z.object({ applicationObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/deletedApplications/:objectId/restore',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator(
      'query',
      z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains/:domainName',
    sValidator('param', z.object({ domainName: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/getObjectsByObjectIds',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', GetObjectsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator(
      'query',
      z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', GroupCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:groupObjectId/$links/members',
    sValidator('param', z.object({ groupObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', GroupAddMemberParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    sValidator(
      'param',
      z.object({ groupObjectId: z.string(), memberObjectId: z.string(), tenantID: z.string() }),
    ),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/$links/owners',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      z.object({ objectId: z.string(), ownerObjectId: z.string(), tenantID: z.string() }),
    ),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/getMemberGroups',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', GroupGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/members',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/owners',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/isMemberOf',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', CheckGroupMembershipParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me/ownedObjects',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator(
      'query',
      z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', OAuth2PermissionGrantSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/oauth2PermissionGrants/:objectId',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator(
      'query',
      z.object({ $filter: z.string().exactOptional(), 'api-version': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', ServicePrincipalCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', ServicePrincipalUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals/:objectId/$links/owners',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', AddOwnerParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      z.object({ objectId: z.string(), ownerObjectId: z.string(), tenantID: z.string() }),
    ),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignments',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', KeyCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/owners',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', PasswordCredentialsUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipalsByAppId/:applicationID/objectId',
    sValidator('param', z.object({ tenantID: z.string(), applicationID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator(
      'query',
      z.object({
        $filter: z.string().exactOptional(),
        $expand: z.string().exactOptional(),
        $top: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(999),
          )
          .default(100)
          .exactOptional(),
        'api-version': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users',
    sValidator('param', z.object({ tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', UserCreateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users/:objectId/getMemberGroups',
    sValidator('param', z.object({ objectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', UserGetMemberGroupsParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', z.object({ upnOrObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', z.object({ upnOrObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/users/:upnOrObjectId',
    sValidator('param', z.object({ upnOrObjectId: z.string(), tenantID: z.string() })),
    sValidator('query', z.object({ 'api-version': z.string() })),
    sValidator('json', UserUpdateParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
