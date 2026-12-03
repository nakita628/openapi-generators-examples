import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const purchaseInvoicesHandler = new Hono()
  .get(
    '/purchase_invoices/:guid',
    tbValidator('param', Type.Object({ guid: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ pmv: Type.Optional(Type.String({ default: '1.0' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging',
    tbValidator(
      'param',
      Type.Object({
        guid: Type.String({ format: 'uuid' }),
        packaging: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('ubl'), Type.Literal('original')], {
            default: 'json',
          }),
        ),
      }),
    ),
    tbValidator('query', Type.Object({ pmv: Type.Optional(Type.String({ default: '1.0' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/purchase_invoices/:guid/:packaging/:package_version',
    tbValidator(
      'param',
      Type.Object({
        guid: Type.String({ format: 'uuid' }),
        packaging: Type.Optional(Type.Literal('ubl', { default: 'ubl' })),
        package_version: Type.Optional(
          Type.Union(
            [
              Type.Literal('si11'),
              Type.Literal('si12'),
              Type.Literal('si20'),
              Type.Literal('aunz'),
              Type.Literal('sg'),
              Type.Literal('jp'),
              Type.Literal('en16931'),
              Type.Literal('original'),
            ],
            { default: 'si11' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
