import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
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
    '/catalogs/:catalogName',
    sValidator(
      'param',
      v.object({
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator('json', UpdateCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName',
    sValidator(
      'param',
      v.object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles',
    sValidator(
      'param',
      v.object({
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
  .post(
    '/catalogs/:catalogName/catalog-roles',
    sValidator(
      'param',
      v.object({
        catalogName: v.pipe(
          v.string(),
          v.regex(/^(?!\s*[sS][yY][sS][tT][eE][mM]\$).*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    ),
    sValidator('json', CreateCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    sValidator(
      'param',
      v.object({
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
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    sValidator(
      'param',
      v.object({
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
    sValidator('json', UpdateCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    sValidator(
      'param',
      v.object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/principal-roles',
    sValidator(
      'param',
      v.object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    sValidator(
      'param',
      v.object({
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
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    sValidator(
      'param',
      v.object({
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
    sValidator('json', AddGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    sValidator(
      'param',
      v.object({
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
    sValidator(
      'query',
      v.object({
        cascade: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    sValidator('json', RevokeGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
