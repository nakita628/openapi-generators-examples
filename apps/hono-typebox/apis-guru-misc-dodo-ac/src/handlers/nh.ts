import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const nhHandler = new Hono()
  .get(
    '/nh/art',
    tbValidator(
      'query',
      Type.Object({
        hasfake: Type.Optional(Type.String()),
        excludedetails: Type.Optional(Type.String()),
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/art/:artwork',
    tbValidator('param', Type.Object({ artwork: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    tbValidator(
      'query',
      Type.Object({
        month: Type.Optional(Type.String()),
        excludedetails: Type.Optional(Type.String()),
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs/:bug',
    tbValidator('param', Type.Object({ bug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing',
    tbValidator(
      'query',
      Type.Object({
        category: Type.Optional(
          Type.Union([
            Type.Literal('Tops'),
            Type.Literal('Bottoms'),
            Type.Literal('Dress-up'),
            Type.Literal('Headwear'),
            Type.Literal('Accessories'),
            Type.Literal('Socks'),
            Type.Literal('Shoes'),
            Type.Literal('Bags'),
            Type.Literal('Umbrellas'),
          ]),
        ),
        color: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Aqua'),
              Type.Literal('Beige'),
              Type.Literal('Black'),
              Type.Literal('Blue'),
              Type.Literal('Brown'),
              Type.Literal('Colorful'),
              Type.Literal('Gray'),
              Type.Literal('Green'),
              Type.Literal('Orange'),
              Type.Literal('Pink'),
              Type.Literal('Purple'),
              Type.Literal('Red'),
              Type.Literal('White'),
              Type.Literal('Yellow'),
            ]),
          ),
        ),
        style: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Active'),
              Type.Literal('Cool'),
              Type.Literal('Cute'),
              Type.Literal('Elegant'),
              Type.Literal('Gorgeous'),
              Type.Literal('Simple'),
            ]),
          ),
        ),
        labeltheme: Type.Optional(
          Type.Union([
            Type.Literal('Comfy'),
            Type.Literal('Everyday'),
            Type.Literal('Fairy tale'),
            Type.Literal('Formal'),
            Type.Literal('Goth'),
            Type.Literal('Outdoorsy'),
            Type.Literal('Party'),
            Type.Literal('Sporty'),
            Type.Literal('Theatrical'),
            Type.Literal('Vacation'),
            Type.Literal('Work'),
          ]),
        ),
        excludedetails: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing/:clothing',
    tbValidator('param', Type.Object({ clothing: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/events',
    tbValidator(
      'query',
      Type.Object({
        date: Type.Optional(Type.String()),
        year: Type.Optional(Type.String()),
        month: Type.Optional(Type.String()),
        day: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    tbValidator(
      'query',
      Type.Object({
        month: Type.Optional(Type.String()),
        excludedetails: Type.Optional(Type.String()),
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish/:fish',
    tbValidator('param', Type.Object({ fish: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all',
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all/:fossil',
    tbValidator('param', Type.Object({ fossil: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups/:fossil_group',
    tbValidator('param', Type.Object({ fossil_group: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals/:fossil',
    tbValidator('param', Type.Object({ fossil: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture',
    tbValidator(
      'query',
      Type.Object({
        category: Type.Optional(
          Type.Union([
            Type.Literal('Housewares'),
            Type.Literal('Miscellaneous'),
            Type.Literal('Wall-mounted'),
          ]),
        ),
        color: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Aqua'),
              Type.Literal('Beige'),
              Type.Literal('Black'),
              Type.Literal('Blue'),
              Type.Literal('Brown'),
              Type.Literal('Colorful'),
              Type.Literal('Gray'),
              Type.Literal('Green'),
              Type.Literal('Orange'),
              Type.Literal('Pink'),
              Type.Literal('Purple'),
              Type.Literal('Red'),
              Type.Literal('White'),
              Type.Literal('Yellow'),
            ]),
          ),
        ),
        excludedetails: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture/:furniture',
    tbValidator('param', Type.Object({ furniture: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior',
    tbValidator(
      'query',
      Type.Object({
        color: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Aqua'),
              Type.Literal('Beige'),
              Type.Literal('Black'),
              Type.Literal('Blue'),
              Type.Literal('Brown'),
              Type.Literal('Colorful'),
              Type.Literal('Gray'),
              Type.Literal('Green'),
              Type.Literal('Orange'),
              Type.Literal('Pink'),
              Type.Literal('Purple'),
              Type.Literal('Red'),
              Type.Literal('White'),
              Type.Literal('Yellow'),
            ]),
          ),
        ),
        excludedetails: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior/:item',
    tbValidator('param', Type.Object({ item: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        color: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Aqua'),
              Type.Literal('Beige'),
              Type.Literal('Black'),
              Type.Literal('Blue'),
              Type.Literal('Brown'),
              Type.Literal('Colorful'),
              Type.Literal('Gray'),
              Type.Literal('Green'),
              Type.Literal('Orange'),
              Type.Literal('Pink'),
              Type.Literal('Purple'),
              Type.Literal('Red'),
              Type.Literal('White'),
              Type.Literal('Yellow'),
            ]),
          ),
        ),
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items',
    tbValidator('query', Type.Object({ excludedetails: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items/:item',
    tbValidator('param', Type.Object({ item: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos',
    tbValidator('query', Type.Object({ excludedetails: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos/:item',
    tbValidator('param', Type.Object({ item: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes',
    tbValidator(
      'query',
      Type.Object({
        material: Type.Optional(Type.String()),
        excludedetails: Type.Optional(Type.String()),
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes/:item',
    tbValidator('param', Type.Object({ item: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea',
    tbValidator(
      'query',
      Type.Object({
        month: Type.Optional(Type.String()),
        excludedetails: Type.Optional(Type.String()),
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea/:sea_creature',
    tbValidator('param', Type.Object({ sea_creature: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    tbValidator('query', Type.Object({ excludedetails: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools/:tool',
    tbValidator('param', Type.Object({ tool: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        thumbsize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-api-key': Type.String({ format: 'uuid' }),
        'accept-version': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
