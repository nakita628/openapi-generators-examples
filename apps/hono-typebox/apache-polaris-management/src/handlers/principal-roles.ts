import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreatePrincipalRoleRequestSchema,
  UpdatePrincipalRoleRequestSchema,
  GrantCatalogRoleRequestSchema,
} from '../components'

export const principalRolesHandler = new Hono()
  .get('/principal-roles', (c) => { throw new Error('Not implemented') })
  .post('/principal-roles', tbValidator('json', CreatePrincipalRoleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/principal-roles/:principalRoleName',
    tbValidator(
      'param',
      Type.Object({
        principalRoleName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principal-roles/:principalRoleName',
    tbValidator(
      'param',
      Type.Object({
        principalRoleName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator('json', UpdatePrincipalRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName',
    tbValidator(
      'param',
      Type.Object({
        principalRoleName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName/principals',
    tbValidator(
      'param',
      Type.Object({
        principalRoleName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    tbValidator(
      'param',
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
    tbValidator('json', GrantCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName/:catalogRoleName',
    tbValidator(
      'param',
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
    (c) => { throw new Error('Not implemented') },
  )
