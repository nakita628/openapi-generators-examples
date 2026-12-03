import { t, type UnwrapSchema } from 'elysia'

export const CatalogsModel = {
  getCatalogParams: t.Object({
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  updateCatalogParams: t.Object({
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  deleteCatalogParams: t.Object({
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  listCatalogRolesParams: t.Object({
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  createCatalogRoleParams: t.Object({
    catalogName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  getCatalogRoleParams: t.Object({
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
  updateCatalogRoleParams: t.Object({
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
  deleteCatalogRoleParams: t.Object({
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
  listAssigneePrincipalRolesForCatalogRoleParams: t.Object({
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
  listGrantsForCatalogRoleParams: t.Object({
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
  addGrantToCatalogRoleParams: t.Object({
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
  revokeGrantFromCatalogRoleParams: t.Object({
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
  revokeGrantFromCatalogRoleQuery: t.Object({ cascade: t.Optional(t.Boolean({ default: false })) }),
} as const

export type CatalogsModel = {
  [k in keyof typeof CatalogsModel]: UnwrapSchema<(typeof CatalogsModel)[k]>
}
