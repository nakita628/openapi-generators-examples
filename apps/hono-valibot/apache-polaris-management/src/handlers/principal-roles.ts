import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreatePrincipalRoleRequestSchema,
  UpdatePrincipalRoleRequestSchema,
  GrantCatalogRoleRequestSchema,
} from '../components'

export const principalRolesHandler = new Hono()
  .get('/principal-roles', (c) => { throw new Error('Not implemented') })
  .post('/principal-roles', sValidator('json', CreatePrincipalRoleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator('json', UpdatePrincipalRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName/principals',
    sValidator(
      'param',
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    sValidator(
      'param',
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    sValidator(
      'param',
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator('json', GrantCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName/:catalogRoleName',
    sValidator(
      'param',
      v.object({
        principalRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        catalogRoleName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
