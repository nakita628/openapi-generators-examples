import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productHandler = new Hono()
  .get('/product', (c) => { throw new Error('Not implemented') })
  .post(
    '/product',
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          }),
        description: z.string().meta({ description: 'Product description.' }).exactOptional(),
        licenseeAutoCreate: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          })
          .exactOptional(),
        licensingInfo: z.string().meta({ description: 'Licensing information.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product name. Together with the version identifies the Product for the end customer.',
          }),
        number: z
          .string()
          .meta({
            description:
              'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
          })
          .exactOptional(),
        vatMode: z
          .enum(['GROSS', 'NET'])
          .meta({ description: 'Vat mode for Product. Supported types: GROSS, NET' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description: 'Product version. Convenience parameter, additional to the Product name.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/:productNumber',
    sValidator('param', z.object({ productNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product/:productNumber',
    sValidator('param', z.object({ productNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({
            description:
              "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          })
          .exactOptional(),
        description: z.string().meta({ description: 'Product description.' }).exactOptional(),
        licenseeAutoCreate: z
          .stringbool()
          .meta({
            description:
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          })
          .exactOptional(),
        licensingInfo: z.string().meta({ description: 'Licensing information.' }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Product name. Together with the version identifies the Product for the end customer.',
          })
          .exactOptional(),
        number: z.string().meta({ description: 'New Product number (update)' }).exactOptional(),
        vatMode: z
          .enum(['GROSS', 'NET'])
          .meta({ description: 'Vat mode for Product. Supported types: GROSS, NET' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description: 'Product version. Convenience parameter, additional to the Product name.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/product/:productNumber',
    sValidator('param', z.object({ productNumber: z.string() })),
    sValidator('query', z.object({ forceCascade: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
