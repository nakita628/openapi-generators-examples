import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(NHArtworkSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ artwork: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    describeRoute({
      description: 'Get a list of all bugs and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHBugSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ bug: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing',
    describeRoute({
      description:
        'Get a list of all clothing items and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHClothingSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ clothing: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/events',
    describeRoute({
      description:
        'Get a list of events and dates in *Animal Crossing: New Horizons*, filterable to specific years, months, or days. Data is available for the current and next year.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHEventSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    describeRoute({
      description: 'Get a list of all fish and their details in *New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHFishSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ fish: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
              schema: resolver(z.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema)),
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ fossil: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    describeRoute({
      description: 'Get a list of all the fossil groups in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHFossilGroupSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ fossil_group: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    describeRoute({
      description: 'Get a list of all the individual fossils in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHIndividualFossilSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ fossil: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture',
    describeRoute({
      description:
        'Get a list of all furniture and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHFurnitureSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ furniture: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior',
    describeRoute({
      description:
        'Get a list of all interior items (flooring, wallpaper, and rugs) and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHInteriorSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ item: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items',
    describeRoute({
      description:
        'Get a list of all miscellaneous items (such as materials, star fragments, fruits, fences, and plants) and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHItemSchema)) } },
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
    validator('query', z.object({ excludedetails: z.string().exactOptional() })),
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ item: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos',
    describeRoute({
      description:
        'Get a list of all character photos+posters and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHPhotoSchema)) } },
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
    validator('query', z.object({ excludedetails: z.string().exactOptional() })),
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ item: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes',
    describeRoute({
      description:
        'Get a list of all recipes and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHRecipeSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ item: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea',
    describeRoute({
      description:
        'Get a list of all sea creatures and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHSeaCreatureSchema)) } },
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ sea_creature: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    describeRoute({
      description: 'Get a list of all tools and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(NHToolSchema)) } },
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
    validator('query', z.object({ excludedetails: z.string().exactOptional() })),
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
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
    validator('param', z.object({ tool: z.string() })),
    validator(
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
    validator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
