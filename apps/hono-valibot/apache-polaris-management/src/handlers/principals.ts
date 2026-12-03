import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        principalName: v.pipe(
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
    '/principals/:principalName',
    sValidator(
      'param',
      v.object({
        principalName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator('json', UpdatePrincipalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName',
    sValidator(
      'param',
      v.object({
        principalName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/rotate',
    sValidator(
      'param',
      v.object({
        principalName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/reset',
    sValidator(
      'param',
      v.object({
        principalName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator('json', ResetPrincipalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principals/:principalName/principal-roles',
    sValidator(
      'param',
      v.object({
        principalName: v.pipe(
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
    '/principals/:principalName/principal-roles',
    sValidator(
      'param',
      v.object({
        principalName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator('json', GrantPrincipalRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName/principal-roles/:principalRoleName',
    sValidator(
      'param',
      v.object({
        principalName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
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
