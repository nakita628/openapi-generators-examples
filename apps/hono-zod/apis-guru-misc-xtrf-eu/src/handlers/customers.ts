import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddressDTOSchema,
  CategoriesDTOSchema,
  ContactDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  CustomerDTOSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers', sValidator('json', CustomerDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/ids',
    sValidator(
      'query',
      z.object({
        updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        nameEquals: z.string().exactOptional(),
        emailEquals: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/customers/persons', (c) => { throw new Error('Not implemented') })
  .post('/customers/persons/accessToken', (c) => { throw new Error('Not implemented') })
  .get(
    '/customers/persons/ids',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/persons/:personId',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId/contact',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId/contact',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/persons/:personId/customFields',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/persons/:personId/customFields',
    sValidator('param', z.object({ personId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/priceLists/:priceListId',
    sValidator('param', z.object({ priceListId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ embed: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CustomerDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:customerId',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/address',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/address',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AddressDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/categories',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/categories',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CategoriesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/contact',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/contact',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ContactDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/correspondenceAddress',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/correspondenceAddress',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AddressDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/customFields',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/customFields',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/customFields/:customFieldKey',
    sValidator(
      'param',
      z.object({ customerId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/customFields/:customFieldKey',
    sValidator(
      'param',
      z.object({ customerId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }),
    ),
    sValidator('json', CustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:customerId/industries',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:customerId/industries',
    sValidator('param', z.object({ customerId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', CategoriesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
