import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getPrincipalRoles: t.procedure
    .output(Schema.toStandardSchemaV1(PrincipalRolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrincipalRoles: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePrincipalRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(PrincipalRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleName: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(PrincipalRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrincipalRolesPrincipalRoleName: t.procedure
    .input(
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
          currentEntityVersion: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The version of the object onto which this update is applied; if the object changed, the update will fail and the caller should retry after fetching the latest version.',
          }),
          properties: Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
            description:
              'If null, the principal role properties remain unchanged. Otherwise this map replaces the current principal role properties, so an empty map clears them.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrincipalRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleName: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNamePrincipals: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(PrincipalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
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
    )
    .output(Schema.toStandardSchemaV1(CatalogRolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogName: t.procedure
    .input(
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
          catalogRole: CatalogRoleSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleName: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
