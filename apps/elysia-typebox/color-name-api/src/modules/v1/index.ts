import { Elysia, t } from 'elysia'
import {
  ColorSchema,
  ColorBasicSchema,
  ColorDescriptionSchema,
  ColorExtensionSchema,
  ErrorSchema,
  ListDescriptionSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Color: ColorSchema,
    ColorBasic: ColorBasicSchema,
    ColorDescription: ColorDescriptionSchema,
    ColorExtension: ColorExtensionSchema,
    Error: ErrorSchema,
    ListDescription: ListDescriptionSchema,
  })
  .get('/v1/docs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get API Documentation',
      description: 'Serves the static HTML documentation page for the API.',
      operationId: 'getDocumentation',
    },
  })
  .get('/v1', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.getColorNamesQuery,
    headers: V1Model.getColorNamesHeaders,
    response: { 200: V1Model.getColorNamesResponse200, 400: 'Error', 422: 'Error' },
    detail: {
      tags: [],
      summary: 'Get color names for specific hex values',
      description:
        "Returns an array of colors from the specified list, with distance calculations \nto show how close each match is to the requested colors. When providing multiple \nvalues, the endpoint will find the closest match for each color.\n\nIf no colors are provided, returns all colors from the specified list.\n\nWhen the server has socket.io enabled, this endpoint will also emit a 'colors' event\nwith the same response data to all connected socket clients.\n",
      operationId: 'getColorNames',
    },
  })
  .get('/v1/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchColorsByNameQuery,
    response: { 200: V1Model.searchColorsByNameResponse200, 400: 'Error' },
    detail: {
      tags: [],
      summary: 'Search for colors by name',
      description:
        'Returns colors whose names contain the search string. The search is case-insensitive.\nThe search string must be at least 3 characters long.\n',
      operationId: 'searchColorsByName',
    },
  })
  .get('/v1/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getColorListsQuery,
    response: { 200: V1Model.getColorListsResponse200, 400: 'Error', 404: 'Error' },
    detail: {
      tags: [],
      summary: 'Get available color name lists',
      description:
        "Returns a list of available color name lists with descriptions and URLs to\nthe color list endpoints. If a specific list key is provided via the 'list' query parameter,\nonly the description for that list will be returned.\n",
      operationId: 'getColorLists',
    },
  })
  .get('/v1/swatch', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getColorSwatchQuery,
    response: { 200: t.Void(), 400: 'Error' },
    detail: {
      tags: [],
      summary: 'Generate a color swatch for any color',
      description:
        'Generates an SVG swatch representation of a color. The swatch can include \nthe color name if provided. The SVG is designed to be visually appealing \nand readable across different backgrounds.\n',
      operationId: 'getColorSwatch',
    },
  })
