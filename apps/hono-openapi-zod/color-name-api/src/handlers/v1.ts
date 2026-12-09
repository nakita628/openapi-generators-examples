import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListDescriptionSchema,
  ColorBasicSchema,
  ColorSchema,
  PossibleListsSchema,
  ErrorSchema,
} from '../components'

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
          content: { 'text/html': { schema: resolver(z.string()) } },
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
                z.object({
                  colors: z.array(ColorSchema).exactOptional(),
                  paletteTitle: z
                    .string()
                    .meta({
                      description:
                        'A creatively generated name for the color palette when multiple colors are requested',
                    })
                    .exactOptional(),
                }),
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
              schema: resolver(ErrorSchema),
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
              schema: resolver(ErrorSchema),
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
      z.object({
        list: PossibleListsSchema.exactOptional(),
        values: z.string().exactOptional(),
        noduplicates: z.stringbool().exactOptional(),
        goodnamesonly: z.stringbool().exactOptional(),
        description: z.stringbool().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-referrer': z.string().exactOptional() })),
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
                z.object({
                  colors: z
                    .array(ColorBasicSchema)
                    .meta({ description: 'Array of colors matching the search term' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'BAD REQUEST - Search term shorter than 3 characters',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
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
      z.object({
        name: z.string().min(3).exactOptional(),
        list: PossibleListsSchema.exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    availableColorNameLists: z
                      .array(z.string())
                      .meta({ description: 'Array of all available list keys' })
                      .exactOptional(),
                    listDescriptions: z
                      .object({
                        default: ListDescriptionSchema.exactOptional(),
                        bestOf: ListDescriptionSchema.exactOptional(),
                      })
                      .meta({ description: 'Object containing descriptions for each list' })
                      .exactOptional(),
                  }),
                  ListDescriptionSchema,
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'BAD REQUEST',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ list: PossibleListsSchema.exactOptional() })),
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
          content: { 'image/svg+xml': { schema: resolver(z.string()) } },
        },
        '400': {
          description: 'BAD REQUEST',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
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
      z.object({
        color: z.string().regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
