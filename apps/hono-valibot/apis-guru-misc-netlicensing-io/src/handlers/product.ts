import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const productHandler = new Hono()
  .get('/product', (c) => { throw new Error('Not implemented') })
  .post(
    '/product',
    sValidator(
      'form',
      v.object({
        active: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Product description.'))),
        licenseeAutoCreate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
            ),
          ),
        ),
        licensingInfo: v.optional(v.pipe(v.string(), v.description('Licensing information.'))),
        name: v.pipe(
          v.string(),
          v.description(
            'Product name. Together with the version identifies the Product for the end customer.',
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
            ),
          ),
        ),
        vatMode: v.optional(
          v.pipe(
            v.picklist(['GROSS', 'NET']),
            v.description('Vat mode for Product. Supported types: GROSS, NET'),
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description('Product version. Convenience parameter, additional to the Product name.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/:productNumber',
    sValidator('param', v.object({ productNumber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product/:productNumber',
    sValidator('param', v.object({ productNumber: v.string() })),
    sValidator(
      'form',
      v.partial(
        v.object({
          active: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'false', the Product is disabled. No new Licensees can be registered for the Product, existing Licensees can not obtain new Licenses.",
            ),
          ),
          description: v.pipe(v.string(), v.description('Product description.')),
          licenseeAutoCreate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              "If set to 'true', non-existing Licensees will be created at first validation attempt.",
            ),
          ),
          licensingInfo: v.pipe(v.string(), v.description('Licensing information.')),
          name: v.pipe(
            v.string(),
            v.description(
              'Product name. Together with the version identifies the Product for the end customer.',
            ),
          ),
          number: v.pipe(v.string(), v.description('New Product number (update)')),
          vatMode: v.pipe(
            v.picklist(['GROSS', 'NET']),
            v.description('Vat mode for Product. Supported types: GROSS, NET'),
          ),
          version: v.pipe(
            v.string(),
            v.description(
              'Product version. Convenience parameter, additional to the Product name.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/product/:productNumber',
    sValidator('param', v.object({ productNumber: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          forceCascade: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
