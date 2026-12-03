import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ForbiddenResponse,
  ManyAudioFeaturesResponse,
  OneAudioFeaturesResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const audioFeaturesHandler = new Hono()
  .get(
    '/audio-features',
    describeRoute({
      description: 'Get audio features for multiple tracks based on their Spotify IDs.\n',
      operationId: 'get-several-audio-features',
      responses: {
        '200': ManyAudioFeaturesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: [] }],
      summary: "Get Tracks' Audio Features\n",
      tags: ['Tracks'],
    }),
    validator(
      'query',
      type({
        ids: type('string').describe(
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids)\nfor the tracks. Maximum: 100 IDs.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/audio-features/:id',
    describeRoute({
      description:
        'Get audio feature information for a single track identified by its unique\nSpotify ID.\n',
      operationId: 'get-audio-features',
      responses: {
        '200': OneAudioFeaturesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: [] }],
      summary: "Get Track's Audio Features\n",
      tags: ['Tracks'],
    }),
    validator(
      'param',
      type({
        id: type('string').describe(
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
