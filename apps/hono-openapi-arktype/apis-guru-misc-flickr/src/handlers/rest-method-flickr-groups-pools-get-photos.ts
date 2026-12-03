import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

export const restMethodFlickrGroupsPoolsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.groups.pools.getPhotos',
  describeRoute({
    description: 'Returns a list of pool photos for a given group',
    operationId: 'getGroupPhotosByID',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ 'photos?': type(PhotoSchema).array() })) },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
