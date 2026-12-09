import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListDescriptionSchema,
  ColorBasicSchema,
  ColorSchema,
  PossibleListsSchema,
  ErrorSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/docs/',
    describeRoute({
      operationId: 'getDocumentation',
      summary: 'Get API Documentation',
      description: 'Serves the static HTML documentation page for the API.',
      responses: {
        '200': {
          description: 'OK - Returns the HTML documentation page.',
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/',
    describeRoute({
      operationId: 'getColorNames',
      summary: 'Get color names for specific hex values',
      description:
        "Returns an array of colors from the specified list, with distance calculations \nto show how close each match is to the requested colors. When providing multiple \nvalues, the endpoint will find the closest match for each color.\n\nIf no colors are provided, returns all colors from the specified list.\n\nWhen the server has socket.io enabled, this endpoint will also emit a 'colors' event\nwith the same response data to all connected socket clients.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    colors: Type.Optional(Type.Array(ColorSchema)),
                    paletteTitle: Type.Optional(
                      Type.String({
                        description:
                          'A creatively generated name for the color palette when multiple colors are requested',
                      }),
                    ),
                  }),
                ),
              ),
              example: {
                paletteTitle: 'Ruby Red',
                colors: [
                  {
                    name: 'Red',
                    hex: '#FF0000',
                    rgb: { r: 255, g: 0, b: 0 },
                    hsl: { h: 0, s: 100, l: 50 },
                    lab: { l: 53.24, a: 80.09, b: 67.2 },
                    luminance: 0.2126,
                    luminanceWCAG: 0.2126,
                    bestContrast: 'white',
                    tagline:
                      'Stop sign, fire engine, Valentine heart: the boldest, most vivid red.',
                    distance: 0,
                    requestedHex: '#FF0000',
                    swatchImg: {
                      svgNamed: '/v1/swatch/?color=ff0000&name=Red',
                      svg: '/v1/swatch/?color=ff0000',
                    },
                  },
                ],
              },
            },
          },
        },
        '400': {
          description:
            'BAD REQUEST - Invalid list key, invalid hex value or too many colors requested',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalidList: {
                  summary: 'Invalid list key',
                  value: {
                    error: {
                      status: 400,
                      message:
                        "Invalid or missing list key: 'nonexistent'. Available keys are: default, bestOf, short, ...",
                    },
                  },
                },
                invalidHex: {
                  summary: 'Invalid hex value',
                  value: { error: { status: 400, message: "'xyz' is not a valid HEX color" } },
                },
              },
            },
          },
        },
        '422': {
          description: 'UNPROCESSABLE ENTITY - Requested more unique colors than available',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                error: {
                  status: 422,
                  message:
                    'Too many colors requested in unique mode. Requested 1600 colors but only 1500 are available.',
                  availableCount: 1500,
                  totalCount: 1500,
                  requestedCount: 1600,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          list: Type.Optional(PossibleListsSchema),
          values: Type.Optional(Type.String()),
          noduplicates: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          goodnamesonly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          description: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-referrer': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/names/',
    describeRoute({
      operationId: 'searchColorsByName',
      summary: 'Search for colors by name',
      description:
        'Returns colors whose names contain the search string. The search is case-insensitive.\nThe search string must be at least 3 characters long.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    colors: Type.Optional(
                      Type.Array(ColorBasicSchema, {
                        description: 'Array of colors matching the search term',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'BAD REQUEST - Search term shorter than 3 characters',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                error: {
                  status: 400,
                  message: 'the color name you are looking for must be at least 3 characters long.',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ minLength: 3 })),
          list: Type.Optional(PossibleListsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/lists/',
    describeRoute({
      operationId: 'getColorLists',
      summary: 'Get available color name lists',
      description:
        "Returns a list of available color name lists with descriptions and URLs to\nthe color list endpoints. If a specific list key is provided via the 'list' query parameter,\nonly the description for that list will be returned.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      availableColorNameLists: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Array of all available list keys',
                        }),
                      ),
                      listDescriptions: Type.Optional(
                        Type.Object(
                          {
                            default: Type.Optional(ListDescriptionSchema),
                            bestOf: Type.Optional(ListDescriptionSchema),
                          },
                          { description: 'Object containing descriptions for each list' },
                        ),
                      ),
                    }),
                    ListDescriptionSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'BAD REQUEST',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                error: {
                  status: 400,
                  message:
                    "Invalid or missing list key: 'nonexistent'. Available keys are: default, bestOf, short, ...",
                },
              },
            },
          },
        },
        '404': {
          description: 'NOT FOUND',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ list: Type.Optional(PossibleListsSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/swatch/',
    describeRoute({
      operationId: 'getColorSwatch',
      summary: 'Generate a color swatch for any color',
      description:
        'Generates an SVG swatch representation of a color. The swatch can include \nthe color name if provided. The SVG is designed to be visually appealing \nand readable across different backgrounds.\n',
      responses: {
        '200': {
          description: 'OK',
          content: { 'image/svg+xml': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': {
          description: 'BAD REQUEST',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                error: {
                  status: 400,
                  message: 'A valid 3 or 6 digit hex color parameter (without #) is required.',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          color: Type.String({ pattern: '^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$' }),
          name: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
