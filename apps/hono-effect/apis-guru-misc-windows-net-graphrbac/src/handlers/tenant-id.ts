import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddOwnerParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationObjectId: Schema.String,
          ownerObjectId: Schema.String,
          tenantID: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(KeyCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PasswordCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/deletedApplications',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/deletedApplications/:applicationObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/deletedApplications/:objectId/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/domains/:domainName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/getObjectsByObjectIds',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GetObjectsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:groupObjectId/$links/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupAddMemberParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupObjectId: Schema.String,
          memberObjectId: Schema.String,
          tenantID: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/$links/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddOwnerParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/groups/:objectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          ownerObjectId: Schema.String,
          tenantID: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/groups/:objectId/getMemberGroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupGetMemberGroupsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/groups/:objectId/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/isMemberOf',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CheckGroupMembershipParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/me/ownedObjects',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/oauth2PermissionGrants',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OAuth2PermissionGrantSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/oauth2PermissionGrants/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $filter: Schema.optionalKey(Schema.String), 'api-version': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ServicePrincipalCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ServicePrincipalUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/servicePrincipals/:objectId/$links/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddOwnerParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.String,
          ownerObjectId: Schema.String,
          tenantID: Schema.String,
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/appRoleAssignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/keyCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(KeyCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/owners',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PasswordCredentialsUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/servicePrincipalsByAppId/:applicationID/objectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantID: Schema.String, applicationID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $filter: Schema.optionalKey(Schema.String),
          $expand: Schema.optionalKey(Schema.String),
          $top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(999),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          'api-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserCreateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenantID/users/:objectId/getMemberGroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserGetMemberGroupsParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:tenantID/users/:upnOrObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ upnOrObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:tenantID/users/:upnOrObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ upnOrObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:tenantID/users/:upnOrObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ upnOrObjectId: Schema.String, tenantID: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ 'api-version': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserUpdateParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
