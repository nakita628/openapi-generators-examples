import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PrincipalsSchema,
  PrincipalRolesSchema,
  CreatePrincipalRoleRequestSchema,
  PrincipalRoleSchema,
  UpdatePrincipalRoleRequestSchema,
  CatalogRolesSchema,
  GrantCatalogRoleRequestSchema,
} from '../components'

export const principalRolesHandler = new Hono()
  .get(
    '/principal-roles',
    describeRoute({
      operationId: 'listPrincipalRoles',
      description: 'List the principal roles',
      responses: {
        '200': {
          description: 'List of principal roles',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalRolesSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to list principal roles' },
        '404': { description: 'The catalog does not exist' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principal-roles',
    describeRoute({
      operationId: 'createPrincipalRole',
      description: 'Create a principal role',
      responses: {
        '201': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalRoleSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to add a principal role' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePrincipalRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName',
    describeRoute({
      operationId: 'getPrincipalRole',
      description: 'Get the principal role details',
      responses: {
        '200': {
          description: 'The requested principal role',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalRoleSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to get principal role details' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .put(
    '/principal-roles/:principalRoleName',
    describeRoute({
      operationId: 'updatePrincipalRole',
      description: 'Update an existing principalRole',
      responses: {
        '200': {
          description: 'The updated principal role',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalRoleSchema)),
            },
          },
        },
        '403': {
          description: 'The caller does not have permission to update principal role details',
        },
        '404': { description: 'The principal role does not exist' },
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
    validator('json', Schema.toStandardSchemaV1(UpdatePrincipalRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName',
    describeRoute({
      operationId: 'deletePrincipalRole',
      description: 'Remove a principal role from polaris',
      responses: {
        '204': { description: 'Success, no content' },
        '403': { description: 'The caller does not have permission to delete a principal role' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/principal-roles/:principalRoleName/principals',
    describeRoute({
      operationId: 'listAssigneePrincipalsForPrincipalRole',
      description: 'List the Principals to whom the target principal role has been assigned',
      responses: {
        '200': {
          description: 'List the Principals to whom the target principal role has been assigned',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PrincipalsSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to list principals' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    describeRoute({
      operationId: 'listCatalogRolesForPrincipalRole',
      description: 'Get the catalog roles mapped to the principal role',
      responses: {
        '200': {
          description: 'The list of catalog roles mapped to the principal role',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogRolesSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to list catalog roles' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogName: Schema.String.check(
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
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    describeRoute({
      operationId: 'assignCatalogRoleToPrincipalRole',
      description: 'Assign a catalog role to a principal role',
      responses: {
        '201': { description: 'Successful response' },
        '403': { description: 'The caller does not have permission to assign a catalog role' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogName: Schema.String.check(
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
    validator('json', Schema.toStandardSchemaV1(GrantCatalogRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName/:catalogRoleName',
    describeRoute({
      operationId: 'revokeCatalogRoleFromPrincipalRole',
      description: 'Remove a catalog role from a principal role',
      responses: {
        '204': { description: 'Success, no content' },
        '403': { description: 'The caller does not have permission to revoke a catalog role' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          principalRoleName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogName: Schema.String.check(
            Schema.isPattern(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          catalogRoleName: Schema.String.check(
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
