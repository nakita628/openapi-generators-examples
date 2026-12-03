import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const nhHandler = new Hono()
  .get(
    '/nh/art',
    sValidator(
      'query',
      z.object({
        hasfake: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/art/:artwork',
    sValidator('param', z.object({ artwork: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    sValidator(
      'query',
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs/:bug',
    sValidator('param', z.object({ bug: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing',
    sValidator(
      'query',
      z.object({
        category: z
          .enum([
            'Tops',
            'Bottoms',
            'Dress-up',
            'Headwear',
            'Accessories',
            'Socks',
            'Shoes',
            'Bags',
            'Umbrellas',
          ])
          .exactOptional(),
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        style: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
          )
          .exactOptional(),
        labeltheme: z
          .enum([
            'Comfy',
            'Everyday',
            'Fairy tale',
            'Formal',
            'Goth',
            'Outdoorsy',
            'Party',
            'Sporty',
            'Theatrical',
            'Vacation',
            'Work',
          ])
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing/:clothing',
    sValidator('param', z.object({ clothing: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/events',
    sValidator(
      'query',
      z.object({
        date: z.string().exactOptional(),
        year: z.string().exactOptional(),
        month: z.string().exactOptional(),
        day: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    sValidator(
      'query',
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish/:fish',
    sValidator('param', z.object({ fish: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all',
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all/:fossil',
    sValidator('param', z.object({ fossil: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups/:fossil_group',
    sValidator('param', z.object({ fossil_group: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals/:fossil',
    sValidator('param', z.object({ fossil: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture',
    sValidator(
      'query',
      z.object({
        category: z.enum(['Housewares', 'Miscellaneous', 'Wall-mounted']).exactOptional(),
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture/:furniture',
    sValidator('param', z.object({ furniture: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior',
    sValidator(
      'query',
      z.object({
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        excludedetails: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior/:item',
    sValidator('param', z.object({ item: z.string() })),
    sValidator(
      'query',
      z.object({
        color: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Aqua',
                'Beige',
                'Black',
                'Blue',
                'Brown',
                'Colorful',
                'Gray',
                'Green',
                'Orange',
                'Pink',
                'Purple',
                'Red',
                'White',
                'Yellow',
              ]),
            ),
          )
          .exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items',
    sValidator('query', z.object({ excludedetails: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items/:item',
    sValidator('param', z.object({ item: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos',
    sValidator('query', z.object({ excludedetails: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos/:item',
    sValidator('param', z.object({ item: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes',
    sValidator(
      'query',
      z.object({
        material: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes/:item',
    sValidator('param', z.object({ item: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea',
    sValidator(
      'query',
      z.object({
        month: z.string().exactOptional(),
        excludedetails: z.string().exactOptional(),
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea/:sea_creature',
    sValidator('param', z.object({ sea_creature: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    sValidator('query', z.object({ excludedetails: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools/:tool',
    sValidator('param', z.object({ tool: z.string() })),
    sValidator(
      'query',
      z.object({
        thumbsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
