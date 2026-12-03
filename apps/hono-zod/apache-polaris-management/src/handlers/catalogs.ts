import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateCatalogRequestSchema,
  UpdateCatalogRequestSchema,
  CreateCatalogRoleRequestSchema,
  UpdateCatalogRoleRequestSchema,
  AddGrantRequestSchema,
  RevokeGrantRequestSchema,
} from '../components'

export const catalogsHandler = new Hono()
  .get('/catalogs', (c) => { throw new Error('Not implemented') })
  .post('/catalogs', sValidator('json', CreateCatalogRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogs/:catalogName',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalogName',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator('json', UpdateCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalogName/catalog-roles',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator('json', CreateCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator('json', UpdateCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/principal-roles',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator('json', AddGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    sValidator(
      'param',
      z.object({
        catalogName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
        catalogRoleName: z
          .string()
          .regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/)
          .min(1)
          .max(256),
      }),
    ),
    sValidator('query', z.object({ cascade: z.stringbool().default(false).exactOptional() })),
    sValidator('json', RevokeGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
