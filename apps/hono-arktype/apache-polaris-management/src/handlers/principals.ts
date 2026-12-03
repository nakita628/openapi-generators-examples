import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreatePrincipalRequestSchema,
  UpdatePrincipalRequestSchema,
  ResetPrincipalRequestSchema,
  GrantPrincipalRoleRequestSchema,
} from '../components'

export const principalsHandler = new Hono()
  .get('/principals', (c) => { throw new Error('Not implemented') })
  .post('/principals', sValidator('json', CreatePrincipalRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/principals/:principalName',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', UpdatePrincipalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/rotate',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/reset',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', ResetPrincipalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principals/:principalName/principal-roles',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName/principal-roles',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    sValidator('json', GrantPrincipalRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName/principal-roles/:principalRoleName',
    sValidator(
      'param',
      type({
        principalName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        principalRoleName: type('string')
          .and(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
