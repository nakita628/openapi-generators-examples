import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  Error401Schema,
  Error404Schema,
  Error500Schema,
  NHArtworkSchema,
  NHBugSchema,
  NHClothingSchema,
  NHEventSchema,
  NHFishSchema,
  NHFossilGroupSchema,
  NHFossilGroupWithIndividualFossilsSchema,
  NHFossilGroupWithIndividualFossilsNoMatchedSchema,
  NHFurnitureSchema,
  NHIndividualFossilSchema,
  NHInteriorSchema,
  NHItemSchema,
  NHPhotoSchema,
  NHRecipeSchema,
  NHSeaCreatureSchema,
  NHToolSchema,
} from '../components'

export const nhHandler = new Hono()
  .get(
    '/nh/art',
    describeRoute({
      description:
        'Get a list of all artwork and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHArtworkSchema).array()) } },
          description: 'A JSON array of artwork.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons artwork',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/art/:artwork',
    describeRoute({
      description:
        'Retrieve information about a specific artwork in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHArtworkSchema) } },
          description: 'A JSON object describing the artwork.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons artwork',
    }),
    validator('param', type({ artwork: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    describeRoute({
      description: 'Get a list of all bugs and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHBugSchema).array()) } },
          description: 'A JSON array of bugs.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons bugs',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs/:bug',
    describeRoute({
      description: 'Retrieve information about a specific bug in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHBugSchema) } },
          description: 'A JSON object describing the bug.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(Error404Schema) } },
          description: 'Could not find the specified bug.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons bug',
    }),
    validator('param', type({ bug: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing',
    describeRoute({
      description:
        'Get a list of all clothing items and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHClothingSchema).array()) } },
          description: 'A JSON array of clothing.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons clothing',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing/:clothing',
    describeRoute({
      description:
        'Retrieve information about a specific clothing item in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHClothingSchema) } },
          description: 'A JSON object describing the clothing.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons clothing',
    }),
    validator('param', type({ clothing: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/events',
    describeRoute({
      description:
        'Get a list of events and dates in *Animal Crossing: New Horizons*, filterable to specific years, months, or days. Data is available for the current and next year.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHEventSchema).array()) } },
          description: 'A JSON array of events.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons events',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    describeRoute({
      description: 'Get a list of all fish and their details in *New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHFishSchema).array()) } },
          description: 'A JSON array of fish.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fish',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish/:fish',
    describeRoute({
      description: 'Retrieve information about a specific fish in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHFishSchema) } },
          description: 'A JSON object describing the fish.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(Error404Schema) } },
          description: 'Could not find the specified fish.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fish',
    }),
    validator('param', type({ fish: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all',
    describeRoute({
      description:
        'Get a list of all the fossil groups with their respective individual fossils in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(NHFossilGroupWithIndividualFossilsNoMatchedSchema).array()),
            },
          },
          description: 'A JSON array of fossil groups.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossil groups or individual fossil',
    }),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/all/:fossil',
    describeRoute({
      description:
        'Retrieve information about a specific fossil group with their respective individual fossils in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NHFossilGroupWithIndividualFossilsSchema) },
          },
          description: 'A JSON object describing the fossil group.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil group with individual fossils',
    }),
    validator('param', type({ fossil: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    describeRoute({
      description: 'Get a list of all the fossil groups in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHFossilGroupSchema).array()) } },
          description: 'A JSON array of fossil groups.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossil groups',
    }),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups/:fossil_group',
    describeRoute({
      description:
        'Retrieve information about a specific fossil group in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHFossilGroupSchema) } },
          description: 'A JSON object describing the fossil group.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil group',
    }),
    validator('param', type({ fossil_group: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    describeRoute({
      description: 'Get a list of all the individual fossils in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(NHIndividualFossilSchema).array()) },
          },
          description: 'A JSON array of individual fossils.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossils',
    }),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals/:fossil',
    describeRoute({
      description:
        'Retrieve information about a specific individual fossil in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHIndividualFossilSchema) } },
          description: 'A JSON object describing the individual fossil.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil',
    }),
    validator('param', type({ fossil: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture',
    describeRoute({
      description:
        'Get a list of all furniture and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHFurnitureSchema).array()) } },
          description: 'A JSON array of furniture.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons furniture',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture/:furniture',
    describeRoute({
      description:
        'Retrieve information about a specific furniture in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHFurnitureSchema) } },
          description: 'A JSON object describing the furniture.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons furniture',
    }),
    validator('param', type({ furniture: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior',
    describeRoute({
      description:
        'Get a list of all interior items (flooring, wallpaper, and rugs) and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHInteriorSchema).array()) } },
          description: 'A JSON array of interior items.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons interior items',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior/:item',
    describeRoute({
      description:
        'Retrieve information about a specific interior item in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHInteriorSchema) } },
          description: 'A JSON object describing the interior item.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons interior item',
    }),
    validator('param', type({ item: 'string' })),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items',
    describeRoute({
      description:
        'Get a list of all miscellaneous items (such as materials, star fragments, fruits, fences, and plants) and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHItemSchema).array()) } },
          description: 'A JSON array of items.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Miscellaneous New Horizons items',
    }),
    validator('query', type({ 'excludedetails?': 'string' })),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items/:item',
    describeRoute({
      description:
        'Retrieve information about a miscellaneous item (such as materials, star fragments, fruits, fences, and plants) in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHItemSchema) } },
          description: 'A JSON object describing the item.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons miscellaneous item',
    }),
    validator('param', type({ item: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos',
    describeRoute({
      description:
        'Get a list of all character photos+posters and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHPhotoSchema).array()) } },
          description: 'A JSON array of photos and posters.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons photos and posters',
    }),
    validator('query', type({ 'excludedetails?': 'string' })),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos/:item',
    describeRoute({
      description:
        'Retrieve information about a character photo or poster in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHPhotoSchema) } },
          description: 'A JSON object describing the photo or poster.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons photo or poster',
    }),
    validator('param', type({ item: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes',
    describeRoute({
      description:
        'Get a list of all recipes and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHRecipeSchema).array()) } },
          description: 'A JSON array of recipes.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons recipes',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes/:item',
    describeRoute({
      description:
        'Retrieve information about a specific recipe in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHRecipeSchema) } },
          description: 'A JSON object describing the recipe.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons recipe',
    }),
    validator('param', type({ item: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea',
    describeRoute({
      description:
        'Get a list of all sea creatures and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHSeaCreatureSchema).array()) } },
          description: 'A JSON array of sea creatures.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons sea creatures',
    }),
    validator(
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
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea/:sea_creature',
    describeRoute({
      description:
        'Retrieve information about a specific sea creature in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHSeaCreatureSchema) } },
          description: 'A JSON object describing the sea creature.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(Error404Schema) } },
          description: 'Could not find the specified sea creature.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons sea creature',
    }),
    validator('param', type({ sea_creature: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    describeRoute({
      description: 'Get a list of all tools and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(NHToolSchema).array()) } },
          description: 'A JSON array of interior items.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons tools',
    }),
    validator('query', type({ 'excludedetails?': 'string' })),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools/:tool',
    describeRoute({
      description: 'Retrieve information about a specific tool in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NHToolSchema) } },
          description: 'A JSON object describing the tool.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(Error401Schema) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(Error500Schema) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons tool',
    }),
    validator('param', type({ tool: 'string' })),
    validator(
      'query',
      type({
        'thumbsize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
