import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PrincipalsSchema,
  PrincipalRolesSchema,
  CreatePrincipalRoleRequestSchema,
  PrincipalRoleSchema,
  UpdatePrincipalRoleRequestSchema,
  CatalogRolesSchema,
  GrantCatalogRoleRequestSchema,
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
            'application/json': { schema: resolver(toStandardSchemaV1(PrincipalRolesSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(PrincipalRoleSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to add a principal role' },
      },
    }),
    validator('json', toStandardSchemaV1(CreatePrincipalRoleRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PrincipalRoleSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to get principal role details' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          principalRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PrincipalRoleSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          principalRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdatePrincipalRoleRequestSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          principalRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PrincipalsSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to list principals' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          principalRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogRolesSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to list catalog roles' },
        '404': { description: 'The principal role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          principalRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
          catalogName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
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
      toStandardSchemaV1(
        Type.Object({
          principalRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
          catalogName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GrantCatalogRoleRequestSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          principalRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
          catalogName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
          catalogRoleName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
