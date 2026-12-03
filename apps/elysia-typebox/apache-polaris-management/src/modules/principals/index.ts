import { Elysia, t } from 'elysia'
import {
  CreatePrincipalRequestSchema,
  GrantPrincipalRoleRequestSchema,
  PrincipalSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  PrincipalWithCredentialsSchema,
  PrincipalsSchema,
  ResetPrincipalRequestSchema,
  UpdatePrincipalRequestSchema,
} from '../../components/schemas'
import { PrincipalsModel } from './model'

export const principals = new Elysia()
  .model({
    CreatePrincipalRequest: CreatePrincipalRequestSchema,
    GrantPrincipalRoleRequest: GrantPrincipalRoleRequestSchema,
    Principal: PrincipalSchema,
    PrincipalRole: PrincipalRoleSchema,
    PrincipalRoles: PrincipalRolesSchema,
    PrincipalWithCredentials: PrincipalWithCredentialsSchema,
    Principals: PrincipalsSchema,
    ResetPrincipalRequest: ResetPrincipalRequestSchema,
    UpdatePrincipalRequest: UpdatePrincipalRequestSchema,
  })
  .get('/principals', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Principals', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'List the principals for the current catalog',
      operationId: 'listPrincipals',
    },
  })
  .post('/principals', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePrincipalRequest',
    response: { 201: 'PrincipalWithCredentials', 403: t.Void() },
    detail: { tags: [], description: 'Create a principal', operationId: 'createPrincipal' },
  })
  .get('/principals/:principalName', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.getPrincipalParams,
    response: { 200: 'Principal', 403: t.Void(), 404: t.Void() },
    detail: { tags: [], description: 'Get the principal details', operationId: 'getPrincipal' },
  })
  .put('/principals/:principalName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.updatePrincipalParams,
    body: 'UpdatePrincipalRequest',
    response: { 200: 'Principal', 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: [],
      description: 'Update an existing principal',
      operationId: 'updatePrincipal',
    },
  })
  .delete('/principals/:principalName', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.deletePrincipalParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Remove a principal from polaris',
      operationId: 'deletePrincipal',
    },
  })
  .post('/principals/:principalName/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.rotateCredentialsParams,
    response: { 200: 'PrincipalWithCredentials', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description:
        "Rotate a principal's credentials and return the new credentials. This operation is *not* idempotent.\nWith the built-in token broker, the previous primary client secret can still be used to request tokens until the next rotation or reset. Unexpired tokens bound to that secret can still be exchanged during that time. If the principal was created with `credentialRotationRequired`, its first rotation invalidates the initial secret immediately.\nToken exchange requires the `polaris-cv` claim. A legacy token without this claim cannot be exchanged even if its issuing secret is still valid.\nIf a client secret may have been exposed, use `resetCredentials` to replace the previous secrets.\nExisting bearer tokens can still authenticate to the Polaris API until they expire, subject to the usual authentication checks. After a role is revoked, a token scoped to all roles uses only the remaining grants. A token that explicitly requests the revoked role fails authentication. Deleting the principal blocks authentication with its existing tokens.",
      operationId: 'rotateCredentials',
    },
  })
  .post('/principals/:principalName/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.resetCredentialsParams,
    body: 'ResetPrincipalRequest',
    response: { 200: 'PrincipalWithCredentials', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description:
        "Replace a principal's credentials and return the new credentials. Polaris generates them by default. If the deployment allows it, the caller can supply credential values. This operation is *not* idempotent.\nWith the built-in token broker, tokens issued with the previous credentials can no longer be exchanged for new tokens. Existing bearer tokens can still authenticate to the Polaris API until they expire, subject to the usual authentication checks. After a role is revoked, a token scoped to all roles uses only the remaining grants. A token that explicitly requests the revoked role fails authentication. Deleting the principal blocks authentication with its existing tokens.",
      operationId: 'resetCredentials',
    },
  })
  .get('/principals/:principalName/principal-roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.listPrincipalRolesAssignedParams,
    response: { 200: 'PrincipalRoles', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'List the roles assigned to the principal',
      operationId: 'listPrincipalRolesAssigned',
    },
  })
  .put('/principals/:principalName/principal-roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.assignPrincipalRoleParams,
    body: 'GrantPrincipalRoleRequest',
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Add a role to the principal',
      operationId: 'assignPrincipalRole',
    },
  })
  .delete('/principals/:principalName/principal-roles/:principalRoleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalsModel.revokePrincipalRoleParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Remove a role from a catalog principal',
      operationId: 'revokePrincipalRole',
    },
  })
