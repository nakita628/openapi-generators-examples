import { t, type UnwrapSchema } from 'elysia'

export const PrincipalsModel = {
  getPrincipalParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  updatePrincipalParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  deletePrincipalParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  rotateCredentialsParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  resetCredentialsParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  listPrincipalRolesAssignedParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  assignPrincipalRoleParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
  revokePrincipalRoleParams: t.Object({
    principalName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
    principalRoleName: t.String({
      pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
      minLength: 1,
      maxLength: 256,
    }),
  }),
} as const

export type PrincipalsModel = {
  [k in keyof typeof PrincipalsModel]: UnwrapSchema<(typeof PrincipalsModel)[k]>
}
