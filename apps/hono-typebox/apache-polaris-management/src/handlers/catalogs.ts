import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/catalogs', tbValidator('json', CreateCatalogRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/catalogs/:catalogName',
    tbValidator(
      'param',
      Type.Object({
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
    '/catalogs/:catalogName',
    tbValidator(
      'param',
      Type.Object({
        catalogName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator('json', UpdateCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName',
    tbValidator(
      'param',
      Type.Object({
        catalogName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles',
    tbValidator(
      'param',
      Type.Object({
        catalogName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalogName/catalog-roles',
    tbValidator(
      'param',
      Type.Object({
        catalogName: Type.String({
          pattern: '^(?!\\s*[sS][yY][sS][tT][eE][mM]\\$).*$',
          minLength: 1,
          maxLength: 256,
        }),
      }),
    ),
    tbValidator('json', CreateCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    tbValidator(
      'param',
      Type.Object({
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
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    tbValidator(
      'param',
      Type.Object({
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
    tbValidator('json', UpdateCatalogRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    tbValidator(
      'param',
      Type.Object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/principal-roles',
    tbValidator(
      'param',
      Type.Object({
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
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    tbValidator(
      'param',
      Type.Object({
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
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    tbValidator(
      'param',
      Type.Object({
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
    tbValidator('json', AddGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    tbValidator(
      'param',
      Type.Object({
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
    tbValidator(
      'query',
      Type.Object({
        cascade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', RevokeGrantRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
