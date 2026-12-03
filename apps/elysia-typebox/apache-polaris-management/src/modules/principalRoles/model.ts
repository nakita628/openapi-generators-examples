import { t, type UnwrapSchema } from 'elysia'

export const PrincipalRolesModel = {
  getPrincipalRoleParams: t.Object({
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  updatePrincipalRoleParams: t.Object({
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  deletePrincipalRoleParams: t.Object({
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  listAssigneePrincipalsForPrincipalRoleParams: t.Object({
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  listCatalogRolesForPrincipalRoleParams: t.Object({
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  assignCatalogRoleToPrincipalRoleParams: t.Object({
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  revokeCatalogRoleFromPrincipalRoleParams: t.Object({
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
    catalogRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
} as const

export type PrincipalRolesModel = {
  [k in keyof typeof PrincipalRolesModel]: UnwrapSchema<(typeof PrincipalRolesModel)[k]>
}
