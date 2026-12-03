import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productHandler = new Hono()
  .get('/product', (c) => { throw new Error('Not implemented') })
  .post(
    '/product',
    sValidator(
      'form',
      type({
        active: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          ),
        'description?': type('string').describe('Product description.'),
        'licenseeAutoCreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          ),
        'licensingInfo?': type('string').describe('Licensing information.'),
        name: type('string').describe(
          'Product name. Together with the version identifies the Product for the end customer.',
        ),
        'number?': type('string').describe(
          'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
        ),
        'vatMode?': type("'GROSS' | 'NET'").describe(
          'Vat mode for Product. Supported types: GROSS, NET',
        ),
        version: type('string').describe(
          'Product version. Convenience parameter, additional to the Product name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/product/:productNumber', sValidator('param', type({ productNumber: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/product/:productNumber',
    sValidator('param', type({ productNumber: 'string' })),
    sValidator(
      'form',
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          ),
        'description?': type('string').describe('Product description.'),
        'licenseeAutoCreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If set to 'true', non-existing Licensees will be created at first validation attempt.",
          ),
        'licensingInfo?': type('string').describe('Licensing information.'),
        'name?': type('string').describe(
          'Product name. Together with the version identifies the Product for the end customer.',
        ),
        'number?': type('string').describe('New Product number (update)'),
        'vatMode?': type("'GROSS' | 'NET'").describe(
          'Vat mode for Product. Supported types: GROSS, NET',
        ),
        'version?': type('string').describe(
          'Product version. Convenience parameter, additional to the Product name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/product/:productNumber',
    sValidator('param', type({ productNumber: 'string' })),
    sValidator(
      'query',
      type({
        'forceCascade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
