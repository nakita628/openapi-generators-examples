import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const nhHandler = new Hono()
  .get(
    '/nh/art',
    describeRoute({
      description:
        'Get a list of all artwork and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHArtworkSchema))),
            },
          },
          description: 'A JSON array of artwork.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons artwork',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NHArtworkSchema)) },
          },
          description: 'A JSON object describing the artwork.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons artwork',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ artwork: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs',
    describeRoute({
      description: 'Get a list of all bugs and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NHBugSchema))) },
          },
          description: 'A JSON array of bugs.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons bugs',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/bugs/:bug',
    describeRoute({
      description: 'Retrieve information about a specific bug in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NHBugSchema)) } },
          description: 'A JSON object describing the bug.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
          description: 'Could not find the specified bug.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons bug',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHClothingSchema))),
            },
          },
          description: 'A JSON array of clothing.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons clothing',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NHClothingSchema)) },
          },
          description: 'A JSON object describing the clothing.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons clothing',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ clothing: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NHEventSchema))) },
          },
          description: 'A JSON array of events.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons events',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish',
    describeRoute({
      description: 'Get a list of all fish and their details in *New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NHFishSchema))) },
          },
          description: 'A JSON array of fish.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fish',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fish/:fish',
    describeRoute({
      description: 'Retrieve information about a specific fish in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NHFishSchema)) } },
          description: 'A JSON object describing the fish.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
          description: 'Could not find the specified fish.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fish',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fish: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Array(NHFossilGroupWithIndividualFossilsNoMatchedSchema)),
              ),
            },
          },
          description: 'A JSON array of fossil groups.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossil groups or individual fossil',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(NHFossilGroupWithIndividualFossilsSchema)),
            },
          },
          description: 'A JSON object describing the fossil group.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil group with individual fossils',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fossil: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/groups',
    describeRoute({
      description: 'Get a list of all the fossil groups in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHFossilGroupSchema))),
            },
          },
          description: 'A JSON array of fossil groups.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossil groups',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NHFossilGroupSchema)) },
          },
          description: 'A JSON object describing the fossil group.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil group',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fossil_group: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/fossils/individuals',
    describeRoute({
      description: 'Get a list of all the individual fossils in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHIndividualFossilSchema))),
            },
          },
          description: 'A JSON array of individual fossils.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossils',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NHIndividualFossilSchema)) },
          },
          description: 'A JSON object describing the individual fossil.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fossil: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHFurnitureSchema))),
            },
          },
          description: 'A JSON array of furniture.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons furniture',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NHFurnitureSchema)) },
          },
          description: 'A JSON object describing the furniture.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons furniture',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ furniture: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHInteriorSchema))),
            },
          },
          description: 'A JSON array of interior items.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons interior items',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NHInteriorSchema)) },
          },
          description: 'A JSON object describing the interior item.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons interior item',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ item: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NHItemSchema))) },
          },
          description: 'A JSON array of items.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Miscellaneous New Horizons items',
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ excludedetails: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NHItemSchema)) } },
          description: 'A JSON object describing the item.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons miscellaneous item',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ item: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NHPhotoSchema))) },
          },
          description: 'A JSON array of photos and posters.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons photos and posters',
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ excludedetails: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NHPhotoSchema)) } },
          description: 'A JSON object describing the photo or poster.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons photo or poster',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ item: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHRecipeSchema))),
            },
          },
          description: 'A JSON array of recipes.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons recipes',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NHRecipeSchema)) } },
          description: 'A JSON object describing the recipe.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons recipe',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ item: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NHSeaCreatureSchema))),
            },
          },
          description: 'A JSON array of sea creatures.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons sea creatures',
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NHSeaCreatureSchema)) },
          },
          description: 'A JSON object describing the sea creature.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error404Schema)) } },
          description: 'Could not find the specified sea creature.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons sea creature',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sea_creature: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools',
    describeRoute({
      description: 'Get a list of all tools and their details in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(NHToolSchema))) },
          },
          description: 'A JSON array of interior items.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons tools',
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ excludedetails: Type.Optional(Type.String()) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nh/tools/:tool',
    describeRoute({
      description: 'Retrieve information about a specific tool in *Animal Crossing: New Horizons*.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NHToolSchema)) } },
          description: 'A JSON object describing the tool.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error401Schema)) } },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons tool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tool: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-api-key': Type.String({ format: 'uuid' }),
          'accept-version': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
