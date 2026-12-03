import { Elysia, t } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { MapModel } from './model'

export const map = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/map', ({ query }) => { throw new Error('Not implemented') }, {
    query: MapModel.map_map_getQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      422: 'HTTPValidationError',
      429: t.Void(),
    },
    detail: {
      tags: ['Weather maps'],
      summary: 'Returns PNG weather map for given area and variable',
      description:
        '## PNG weather forecast maps for given area and variable\n\n### Area specification\nThere are two ways to specify geographical area you need for your map:\n1. Specify `X` and `Y` coordinates and zoom level `Z` of desired tile in <a href="https://www.maptiler.com/google-maps-coordinates-tile-bounds-projection/" rel="nofollow" target="_blank">Google Maps Tile notation</a>.\n2. Specify latitude and longitude bounds of the area you want to cover.\n\n### Notes\n* The resulting PNG maps are **always** in <a href="https://epsg.io/3857" rel="nofollow" target="_blank">Google Mercator projection (EPSG:3857)</a>.\n* As Meteosource only covers areas between latitudes 80° and -80°, you can only request maps within these bounds, when specifying the latitude and longitude boundaries. When specifying the area using Google Maps Tile notation, the regions outside our supported latitudes will be fully transparent.\n* The finest resolution is not available for maps covering very large regions. The resulting map will be automatically downscaled in this case, to guarantee high-speed responses.\n* Weather maps are only supported for forecasts, not for archive data.\n',
      operationId: 'map_map_get',
      security: [{ APIKeyHeader: [] }],
    },
  })
