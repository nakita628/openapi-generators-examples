import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CatalogSchema,
  CatalogsSchema,
  CreateCatalogRequestSchema,
  GrantResourceSchema,
  GrantResourcesSchema,
  PrincipalRolesSchema,
  StorageConfigInfoSchema,
} from '../components'

const t = initTRPC.create()

export const catalogsRouter = t.router({
  getCatalogs: t.procedure.output(CatalogsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCatalogs: t.procedure
    .input(CreateCatalogRequestSchema)
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogName: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(CatalogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogName: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'currentEntityVersion?': type('number.integer').describe(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
        'properties?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'If omitted or null, the catalog properties remain unchanged. Otherwise this map replaces the current catalog properties, so an empty map clears them.',
          ),
        'storageConfigInfo?': StorageConfigInfoSchema,
      }),
    )
    .output(CatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogName: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogNameCatalogRoles: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(CatalogRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogNameCatalogRoles: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRole: CatalogRoleSchema,
      }),
    )
    .output(CatalogRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogNameCatalogRolesCatalogRoleName: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(CatalogRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogNameCatalogRolesCatalogRoleName: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        currentEntityVersion: type('number.integer').describe(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
        properties: type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'If null, the catalog role properties remain unchanged. Otherwise this map replaces the current catalog role properties, so an empty map clears them.',
          ),
      }),
    )
    .output(CatalogRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCatalogsCatalogNameCatalogRolesCatalogRoleName: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRoles: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(PrincipalRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(GrantResourcesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        grant: GrantResourceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrants: t.procedure
    .input(
      type({
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'cascade?': 'boolean',
        grant: GrantResourceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
