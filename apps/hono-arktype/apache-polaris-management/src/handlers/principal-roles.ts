import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', UpdatePrincipalRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName',
    sValidator(
      'param',
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName/principals',
    sValidator(
      'param',
      type({
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    sValidator(
      'param',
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
    ),
    sValidator('json', GrantCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName/:catalogRoleName',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
