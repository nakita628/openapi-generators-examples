import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreatePrincipalRequestSchema,
  UpdatePrincipalRequestSchema,
  ResetPrincipalRequestSchema,
  GrantPrincipalRoleRequestSchema,
} from '../components'

export const principalsHandler = new Hono()
  .get('/principals', (c) => { throw new Error('Not implemented') })
  .post('/principals', tbValidator('json', CreatePrincipalRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/principals/:principalName',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator('json', UpdatePrincipalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/rotate',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/principals/:principalName/reset',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator('json', ResetPrincipalRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/principals/:principalName/principal-roles',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/principals/:principalName/principal-roles',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator('json', GrantPrincipalRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/principals/:principalName/principal-roles/:principalRoleName',
    tbValidator(
      'param',
      Type.Object({
        principalName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
        principalRoleName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
