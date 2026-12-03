import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PrincipalsSchema,
  PrincipalWithCredentialsSchema,
  CreatePrincipalRequestSchema,
  PrincipalSchema,
  UpdatePrincipalRequestSchema,
  ResetPrincipalRequestSchema,
  PrincipalRolesSchema,
  GrantPrincipalRoleRequestSchema,
} from '../components'

export const principalsHandler = new Hono()
  .get(
    '/principals',
    describeRoute({
      operationId: 'listPrincipals',
      description: 'List the principals for the current catalog',
      responses: {
        '200': {
          description: 'List of principals for this catalog',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PrincipalsSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to list catalog admins' },
        '404': { description: 'The catalog does not exist' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals',
    describeRoute({
      operationId: 'createPrincipal',
      description: 'Create a principal',
      responses: {
        '201': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalWithCredentialsSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to add a principal' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePrincipalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principals/:principalName',
    describeRoute({
      operationId: 'getPrincipal',
      description: 'Get the principal details',
      responses: {
        '200': {
          description: 'The requested principal',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PrincipalSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to get principal details' },
        '404': { description: 'The catalog or principal does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName',
    describeRoute({
      operationId: 'updatePrincipal',
      description: 'Update an existing principal',
      responses: {
        '200': {
          description: 'The updated principal',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PrincipalSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to update principal details' },
        '404': { description: 'The principal does not exist' },
        '409': {
          description:
            "The entity version doesn't match the currentEntityVersion; retry after fetching latest version",
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePrincipalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName',
    describeRoute({
      operationId: 'deletePrincipal',
      description: 'Remove a principal from polaris',
      responses: {
        '204': { description: 'Success, no content' },
        '403': { description: 'The caller does not have permission to delete a principal' },
        '404': { description: 'The principal does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/rotate',
    describeRoute({
      operationId: 'rotateCredentials',
      description:
        "Rotate a principal's credentials and return the new credentials. This operation is *not* idempotent.\nWith the built-in token broker, the previous primary client secret can still be used to request tokens until the next rotation or reset. Unexpired tokens bound to that secret can still be exchanged during that time. If the principal was created with `credentialRotationRequired`, its first rotation invalidates the initial secret immediately.\nToken exchange requires the `polaris-cv` claim. A legacy token without this claim cannot be exchanged even if its issuing secret is still valid.\nIf a client secret may have been exposed, use `resetCredentials` to replace the previous secrets.\nExisting bearer tokens can still authenticate to the Polaris API until they expire, subject to the usual authentication checks. After a role is revoked, a token scoped to all roles uses only the remaining grants. A token that explicitly requests the revoked role fails authentication. Deleting the principal blocks authentication with its existing tokens.",
      responses: {
        '200': {
          description: 'The principal details along with the newly rotated credentials',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalWithCredentialsSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to rotate credentials' },
        '404': { description: 'The principal does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/reset',
    describeRoute({
      operationId: 'resetCredentials',
      description:
        "Replace a principal's credentials and return the new credentials. Polaris generates them by default. If the deployment allows it, the caller can supply credential values. This operation is *not* idempotent.\nWith the built-in token broker, tokens issued with the previous credentials can no longer be exchanged for new tokens. Existing bearer tokens can still authenticate to the Polaris API until they expire, subject to the usual authentication checks. After a role is revoked, a token scoped to all roles uses only the remaining grants. A token that explicitly requests the revoked role fails authentication. Deleting the principal blocks authentication with its existing tokens.",
      responses: {
        '200': {
          description: 'The principal details along with the newly reset credentials',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalWithCredentialsSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to reset credentials' },
        '404': { description: 'The principal does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ResetPrincipalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principals/:principalName/principal-roles',
    describeRoute({
      operationId: 'listPrincipalRolesAssigned',
      description: 'List the roles assigned to the principal',
      responses: {
        '200': {
          description: 'List of roles assigned to this principal',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalRolesSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to list roles' },
        '404': { description: 'The principal or catalog does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName/principal-roles',
    describeRoute({
      operationId: 'assignPrincipalRole',
      description: 'Add a role to the principal',
      responses: {
        '201': { description: 'Successful response' },
        '403': {
          description: 'The caller does not have permission to add assign a role to the principal',
        },
        '404': { description: 'The catalog, the principal, or the role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GrantPrincipalRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName/principal-roles/:principalRoleName',
    describeRoute({
      operationId: 'revokePrincipalRole',
      description: 'Remove a role from a catalog principal',
      responses: {
        '204': { description: 'Success, no content' },
        '403': {
          description: 'The caller does not have permission to remove a role from the principal',
        },
        '404': { description: 'The catalog or principal does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
