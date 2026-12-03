import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const nhHandler = new Hono()
  .get(
    '/nh/art',
    sValidator(
      'query',
      type({
        'hasfake?': 'string',
        'excludedetails?': 'string',
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/art/:artwork',
    sValidator('param', type({ artwork: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    sValidator(
      'query',
      type({
        'month?': 'string',
        'excludedetails?': 'string',
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs/:bug',
    sValidator('param', type({ bug: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing',
    sValidator(
      'query',
      type({
        'category?':
          "'Tops' | 'Bottoms' | 'Dress-up' | 'Headwear' | 'Accessories' | 'Socks' | 'Shoes' | 'Bags' | 'Umbrellas'",
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'style?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Active' | 'Cool' | 'Cute' | 'Elegant' | 'Gorgeous' | 'Simple'").array(),
        ),
        'labeltheme?':
          "'Comfy' | 'Everyday' | 'Fairy tale' | 'Formal' | 'Goth' | 'Outdoorsy' | 'Party' | 'Sporty' | 'Theatrical' | 'Vacation' | 'Work'",
        'excludedetails?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing/:clothing',
    sValidator('param', type({ clothing: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/events',
    sValidator(
      'query',
      type({
        'date?': 'string',
        'year?': 'string',
        'month?': 'string',
        'day?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    sValidator(
      'query',
      type({
        'month?': 'string',
        'excludedetails?': 'string',
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish/:fish',
    sValidator('param', type({ fish: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all',
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all/:fossil',
    sValidator('param', type({ fossil: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups/:fossil_group',
    sValidator('param', type({ fossil_group: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals/:fossil',
    sValidator('param', type({ fossil: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture',
    sValidator(
      'query',
      type({
        'category?': "'Housewares' | 'Miscellaneous' | 'Wall-mounted'",
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'excludedetails?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture/:furniture',
    sValidator('param', type({ furniture: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior',
    sValidator(
      'query',
      type({
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'excludedetails?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior/:item',
    sValidator('param', type({ item: 'string' })),
    sValidator(
      'query',
      type({
        'color?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Aqua' | 'Beige' | 'Black' | 'Blue' | 'Brown' | 'Colorful' | 'Gray' | 'Green' | 'Orange' | 'Pink' | 'Purple' | 'Red' | 'White' | 'Yellow'",
          ).array(),
        ),
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items',
    sValidator('query', type({ 'excludedetails?': 'string' })),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items/:item',
    sValidator('param', type({ item: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos',
    sValidator('query', type({ 'excludedetails?': 'string' })),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos/:item',
    sValidator('param', type({ item: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes',
    sValidator(
      'query',
      type({
        'material?': 'string',
        'excludedetails?': 'string',
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes/:item',
    sValidator('param', type({ item: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea',
    sValidator(
      'query',
      type({
        'month?': 'string',
        'excludedetails?': 'string',
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea/:sea_creature',
    sValidator('param', type({ sea_creature: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    sValidator('query', type({ 'excludedetails?': 'string' })),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools/:tool',
    sValidator('param', type({ tool: 'string' })),
    sValidator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
