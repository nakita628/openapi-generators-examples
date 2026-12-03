import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(NHArtworkSchema)) } },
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
      v.partial(
        v.object({
          hasfake: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ artwork: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    describeRoute({
      description: 'Get a list of all bugs and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHBugSchema)) } },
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
      v.partial(
        v.object({
          month: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ bug: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/clothing',
    describeRoute({
      description:
        'Get a list of all clothing items and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHClothingSchema)) } },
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
      v.partial(
        v.object({
          category: v.picklist([
            'Tops',
            'Bottoms',
            'Dress-up',
            'Headwear',
            'Accessories',
            'Socks',
            'Shoes',
            'Bags',
            'Umbrellas',
          ]),
          color: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          style: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple'])),
          ),
          labeltheme: v.picklist([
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
          ]),
          excludedetails: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ clothing: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/events',
    describeRoute({
      description:
        'Get a list of events and dates in *Animal Crossing: New Horizons*, filterable to specific years, months, or days. Data is available for the current and next year.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHEventSchema)) } },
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
      v.partial(
        v.object({
          date: v.string(),
          year: v.string(),
          month: v.string(),
          day: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    describeRoute({
      description: 'Get a list of all fish and their details in *New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHFishSchema)) } },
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
      v.partial(
        v.object({
          month: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ fish: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
              schema: resolver(v.array(NHFossilGroupWithIndividualFossilsNoMatchedSchema)),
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
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ fossil: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    describeRoute({
      description: 'Get a list of all the fossil groups in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHFossilGroupSchema)) } },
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
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ fossil_group: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    describeRoute({
      description: 'Get a list of all the individual fossils in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHIndividualFossilSchema)) } },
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
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ fossil: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/furniture',
    describeRoute({
      description:
        'Get a list of all furniture and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHFurnitureSchema)) } },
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
      v.partial(
        v.object({
          category: v.picklist(['Housewares', 'Miscellaneous', 'Wall-mounted']),
          color: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          excludedetails: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ furniture: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/interior',
    describeRoute({
      description:
        'Get a list of all interior items (flooring, wallpaper, and rugs) and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHInteriorSchema)) } },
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
      v.partial(
        v.object({
          color: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          excludedetails: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ item: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          color: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/items',
    describeRoute({
      description:
        'Get a list of all miscellaneous items (such as materials, star fragments, fruits, fences, and plants) and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHItemSchema)) } },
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
    validator('query', v.partial(v.object({ excludedetails: v.string() }))),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ item: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/photos',
    describeRoute({
      description:
        'Get a list of all character photos+posters and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHPhotoSchema)) } },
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
    validator('query', v.partial(v.object({ excludedetails: v.string() }))),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ item: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/recipes',
    describeRoute({
      description:
        'Get a list of all recipes and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHRecipeSchema)) } },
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
      v.partial(
        v.object({
          material: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ item: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/sea',
    describeRoute({
      description:
        'Get a list of all sea creatures and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHSeaCreatureSchema)) } },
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
      v.partial(
        v.object({
          month: v.string(),
          excludedetails: v.string(),
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ sea_creature: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    describeRoute({
      description: 'Get a list of all tools and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(NHToolSchema)) } },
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
    validator('query', v.partial(v.object({ excludedetails: v.string() }))),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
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
    validator('param', v.object({ tool: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          thumbsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'x-api-key': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'accept-version': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
