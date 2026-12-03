import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    describeRoute({
      operationId: 'listCatalogs',
      description: 'List all catalogs in this polaris service',
      responses: {
        '200': {
          description: 'List of catalogs in the polaris service',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogsSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogSchema)) },
          },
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
    validator('json', Schema.toStandardSchemaV1(CreateCatalogRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogSchema)) },
          },
        },
        '403': { description: 'The caller does not have permission to read catalog details' },
        '404': { description: 'The catalog does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    '/catalogs/:catalogName',
    describeRoute({
      operationId: 'updateCatalog',
      description: 'Update an existing catalog',
      responses: {
        '200': {
          description: 'The catalog details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    validator('json', Schema.toStandardSchemaV1(UpdateCatalogRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/catalogs/:catalogName/catalog-roles',
    describeRoute({
      operationId: 'listCatalogRoles',
      description: 'List existing roles in the catalog',
      responses: {
        '200': {
          description: 'The list of roles that exist in this catalog',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogRolesSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .post(
    '/catalogs/:catalogName/catalog-roles',
    describeRoute({
      operationId: 'createCatalogRole',
      description: 'Create a new role in the catalog',
      responses: {
        '201': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogRoleSchema)) },
          },
        },
        '403': { description: 'The principal is not authorized to create roles' },
        '404': { description: 'The catalog does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    validator('json', Schema.toStandardSchemaV1(CreateCatalogRoleRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogRoleSchema)) },
          },
        },
        '403': { description: 'The principal is not authorized to read role data' },
        '404': { description: 'The catalog or the role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    describeRoute({
      operationId: 'updateCatalogRole',
      description: 'Update an existing role in the catalog',
      responses: {
        '200': {
          description: 'The specified role details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogRoleSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    validator('json', Schema.toStandardSchemaV1(UpdateCatalogRoleRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/principal-roles',
    describeRoute({
      operationId: 'listAssigneePrincipalRolesForCatalogRole',
      description: 'List the PrincipalRoles to which the target catalog role has been assigned',
      responses: {
        '200': {
          description: 'List the PrincipalRoles to which the target catalog role has been assigned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrincipalRolesSchema)),
            },
          },
        },
        '403': { description: 'The caller does not have permission to list principal roles' },
        '404': { description: 'The catalog or catalog role does not exist' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    describeRoute({
      operationId: 'listGrantsForCatalogRole',
      description: 'List the grants the catalog role holds',
      responses: {
        '200': {
          description: 'List of all grants given to the role in this catalog',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GrantResourcesSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    validator('json', Schema.toStandardSchemaV1(AddGrantRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cascade: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RevokeGrantRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
