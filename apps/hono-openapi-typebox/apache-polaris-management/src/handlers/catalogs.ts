import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CatalogsSchema,
  CreateCatalogRequestSchema,
  CatalogSchema,
  UpdateCatalogRequestSchema,
  PrincipalRolesSchema,
  CatalogRolesSchema,
  CreateCatalogRoleRequestSchema,
  CatalogRoleSchema,
  UpdateCatalogRoleRequestSchema,
  AddGrantRequestSchema,
  RevokeGrantRequestSchema,
  GrantResourcesSchema,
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

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    describeRoute({
      operationId: 'listCatalogs',
      description: 'List all catalogs in this polaris service',
      responses: {
        '200': {
          description: 'List of catalogs in the polaris service',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CatalogsSchema)) } },
        },
        '403': { description: 'The caller does not have permission to list catalog details' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs',
    describeRoute({
      operationId: 'createCatalog',
      description: 'Add a new Catalog',
      responses: {
        '201': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CatalogSchema)) } },
        },
        '400': {
          description:
            'The request is invalid, for example an unsupported or incomplete storage or connection configuration',
        },
        '403': { description: 'The caller does not have permission to create a catalog' },
        '404': { description: 'The catalog does not exist' },
        '409': { description: 'A catalog with the specified name already exists' },
      },
    }),
    validator('json', toStandardSchemaV1(CreateCatalogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName',
    describeRoute({
      operationId: 'getCatalog',
      description: 'Get the details of a catalog',
      responses: {
        '200': {
          description: 'The catalog details',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CatalogSchema)) } },
        },
        '403': { description: 'The caller does not have permission to read catalog details' },
        '404': { description: 'The catalog does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
    '/catalogs/:catalogName',
    describeRoute({
      operationId: 'updateCatalog',
      description: 'Update an existing catalog',
      responses: {
        '200': {
          description: 'The catalog details',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CatalogSchema)) } },
        },
        '403': { description: 'The caller does not have permission to update catalog details' },
        '404': { description: 'The catalog does not exist' },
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
          catalogName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateCatalogRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName',
    describeRoute({
      operationId: 'deleteCatalog',
      description: 'Delete an existing catalog. The catalog must be empty.',
      responses: {
        '204': { description: 'Success, no content' },
        '403': { description: 'The caller does not have permission to delete a catalog' },
        '404': { description: 'The catalog does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles',
    describeRoute({
      operationId: 'listCatalogRoles',
      description: 'List existing roles in the catalog',
      responses: {
        '200': {
          description: 'The list of roles that exist in this catalog',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogRolesSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
  .post(
    '/catalogs/:catalogName/catalog-roles',
    describeRoute({
      operationId: 'createCatalogRole',
      description: 'Create a new role in the catalog',
      responses: {
        '201': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogRoleSchema)) },
          },
        },
        '403': { description: 'The principal is not authorized to create roles' },
        '404': { description: 'The catalog does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          catalogName: Type.String({
            pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
            minLength: 1,
            maxLength: 256,
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateCatalogRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    describeRoute({
      operationId: 'getCatalogRole',
      description: 'Get the details of an existing role',
      responses: {
        '200': {
          description: 'The specified role details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogRoleSchema)) },
          },
        },
        '403': { description: 'The principal is not authorized to read role data' },
        '404': { description: 'The catalog or the role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    describeRoute({
      operationId: 'updateCatalogRole',
      description: 'Update an existing role in the catalog',
      responses: {
        '200': {
          description: 'The specified role details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogRoleSchema)) },
          },
        },
        '403': { description: 'The principal is not authorized to update roles' },
        '404': { description: 'The catalog or the role does not exist' },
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
    validator('json', toStandardSchemaV1(UpdateCatalogRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    describeRoute({
      operationId: 'deleteCatalogRole',
      description:
        'Delete an existing role from the catalog. All associated grants will also be deleted',
      responses: {
        '204': { description: 'Success, no content' },
        '403': { description: 'The principal is not authorized to delete roles' },
        '404': { description: 'The catalog or the role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/principal-roles',
    describeRoute({
      operationId: 'listAssigneePrincipalRolesForCatalogRole',
      description: 'List the PrincipalRoles to which the target catalog role has been assigned',
      responses: {
        '200': {
          description: 'List the PrincipalRoles to which the target catalog role has been assigned',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrincipalRolesSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to list principal roles' },
        '404': { description: 'The catalog or catalog role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    describeRoute({
      operationId: 'listGrantsForCatalogRole',
      description: 'List the grants the catalog role holds',
      responses: {
        '200': {
          description: 'List of all grants given to the role in this catalog',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantResourcesSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    describeRoute({
      operationId: 'addGrantToCatalogRole',
      description: 'Add a new grant to the catalog role',
      responses: {
        '201': { description: 'Successful response' },
        '403': { description: 'The principal is not authorized to create grants' },
        '404': { description: 'The catalog or the role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
    validator('json', toStandardSchemaV1(AddGrantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    describeRoute({
      operationId: 'revokeGrantFromCatalogRole',
      description:
        'Delete a specific grant from the role. This may be a subset or a superset of the grants the role has. In case of a subset, the role will retain the grants not specified. If the `cascade` parameter is true, grant revocation will have a cascading effect - that is, if a principal has specific grants on a subresource, and grants are revoked on a parent resource, the grants present on the subresource will be revoked as well. By default, this behavior is disabled and grant revocation only affects the specified resource.',
      responses: {
        '201': { description: 'Successful response' },
        '403': { description: 'The principal is not authorized to create grants' },
        '404': { description: 'The catalog or the role does not exist' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cascade: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RevokeGrantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
