import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ForbiddenResponse,
  OneAudioAnalysisResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const audioAnalysisHandler = new Hono().get(
  '/audio-analysis/:id',
  describeRoute({
    description:
      'Get a low-level audio analysis for a track in the Spotify catalog. The audio analysis describes the track’s structure and musical content, including rhythm, pitch, and timbre.\n',
    operationId: 'get-audio-analysis',
    responses: {
      '200': OneAudioAnalysisResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '429': TooManyRequestsResponse,
    },
    security: [{ oauth_2_0: [] }],
    summary: "Get Track's Audio Analysis\n",
    tags: ['Tracks'],
  }),
  validator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the track.\n',
        ),
        v.metadata({ examples: ['11dFghVXANMlKmJXsNCbNl'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
