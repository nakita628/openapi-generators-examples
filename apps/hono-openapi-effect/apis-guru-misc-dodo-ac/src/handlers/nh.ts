import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHArtworkSchema))),
            },
          },
          description: 'A JSON array of artwork.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons artwork',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hasfake: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHArtworkSchema)) },
          },
          description: 'A JSON object describing the artwork.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons artwork',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ artwork: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHBugSchema))),
            },
          },
          description: 'A JSON array of bugs.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons bugs',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHBugSchema)) },
          },
          description: 'A JSON object describing the bug.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error404Schema)) },
          },
          description: 'Could not find the specified bug.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons bug',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bug: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHClothingSchema))),
            },
          },
          description: 'A JSON array of clothing.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons clothing',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Literals([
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
          ),
          color: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          style: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['Active', 'Cool', 'Cute', 'Elegant', 'Gorgeous', 'Simple']),
                ),
              ),
            ),
          ),
          labeltheme: Schema.optionalKey(
            Schema.Literals([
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
          ),
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHClothingSchema)) },
          },
          description: 'A JSON object describing the clothing.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons clothing',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ clothing: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHEventSchema))),
            },
          },
          description: 'A JSON array of events.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons events',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.String),
          month: Schema.optionalKey(Schema.String),
          day: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHFishSchema))),
            },
          },
          description: 'A JSON array of fish.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fish',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHFishSchema)) },
          },
          description: 'A JSON object describing the fish.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error404Schema)) },
          },
          description: 'Could not find the specified fish.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fish',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fish: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.Array(NHFossilGroupWithIndividualFossilsNoMatchedSchema),
                ),
              ),
            },
          },
          description: 'A JSON array of fossil groups.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossil groups or individual fossil',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(NHFossilGroupWithIndividualFossilsSchema)),
            },
          },
          description: 'A JSON object describing the fossil group.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil group with individual fossils',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fossil: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHFossilGroupSchema))),
            },
          },
          description: 'A JSON array of fossil groups.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossil groups',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NHFossilGroupSchema)),
            },
          },
          description: 'A JSON object describing the fossil group.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil group',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fossil_group: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHIndividualFossilSchema))),
            },
          },
          description: 'A JSON array of individual fossils.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons fossils',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NHIndividualFossilSchema)),
            },
          },
          description: 'A JSON object describing the individual fossil.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons fossil',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ fossil: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHFurnitureSchema))),
            },
          },
          description: 'A JSON array of furniture.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons furniture',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Literals(['Housewares', 'Miscellaneous', 'Wall-mounted']),
          ),
          color: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHFurnitureSchema)) },
          },
          description: 'A JSON object describing the furniture.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons furniture',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ furniture: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHInteriorSchema))),
            },
          },
          description: 'A JSON array of interior items.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons interior items',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          excludedetails: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHInteriorSchema)) },
          },
          description: 'A JSON object describing the interior item.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons interior item',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHItemSchema))),
            },
          },
          description: 'A JSON array of items.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Miscellaneous New Horizons items',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHItemSchema)) },
          },
          description: 'A JSON object describing the item.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons miscellaneous item',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHPhotoSchema))),
            },
          },
          description: 'A JSON array of photos and posters.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons photos and posters',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHPhotoSchema)) },
          },
          description: 'A JSON object describing the photo or poster.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons photo or poster',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHRecipeSchema))),
            },
          },
          description: 'A JSON array of recipes.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons recipes',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          material: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHRecipeSchema)) },
          },
          description: 'A JSON object describing the recipe.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons recipe',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ item: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHSeaCreatureSchema))),
            },
          },
          description: 'A JSON array of sea creatures.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons sea creatures',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(Schema.String),
          excludedetails: Schema.optionalKey(Schema.String),
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NHSeaCreatureSchema)),
            },
          },
          description: 'A JSON object describing the sea creature.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error404Schema)) },
          },
          description: 'Could not find the specified sea creature.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons sea creature',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sea_creature: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NHToolSchema))),
            },
          },
          description: 'A JSON array of interior items.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'All New Horizons tools',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ excludedetails: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NHToolSchema)) },
          },
          description: 'A JSON object describing the tool.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
          },
          description: 'Failed to authenticate user from `X-API-KEY`.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
          description: 'There was an error fetching the requested data.',
        },
      },
      summary: 'Single New Horizons tool',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tool: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbsize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.String.check(Schema.isUUID()),
          'accept-version': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
