import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CreatePrincipalRoleRequestSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  PrincipalsSchema,
} from '../components'

const t = initTRPC.create()

export const principalRolesRouter = t.router({
  getPrincipalRoles: t.procedure.output(PrincipalRolesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPrincipalRoles: t.procedure
    .input(CreatePrincipalRoleRequestSchema)
    .output(PrincipalRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleName: t.procedure
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(PrincipalRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrincipalRolesPrincipalRoleName: t.procedure
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        currentEntityVersion: type('number.integer').describe(
          'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
        ),
        properties: type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
          ),
      }),
    )
    .output(PrincipalRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleName: t.procedure
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNamePrincipals: t.procedure
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(PrincipalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        catalogRole: CatalogRoleSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName: t.procedure
    .input(
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
})
