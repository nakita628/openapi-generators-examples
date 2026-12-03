import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UUIDv4Schema, ShortUUIDSchema } from '../components'

export const downloadHandler = new Hono().get(
  '/download/videos/generate/:videoIdOrUUID',
  describeRoute({
    operationId: 'downloadVideoFile',
    tags: ['Video Download'],
    summary: 'Download video file',
    description:
      'Generate a mp4 container that contains at most 1 video stream and at most 1 audio stream. Mainly used to merge the HLS audio only video file and the HLS video only resolution file.',
    responses: {
      '200': { description: 'successful operation' },
      '403': {
        description:
          '**PeerTube >= 9.0** remote video that does not respect follow constraints (see `does_not_respect_follow_constraints` error code)',
      },
    },
  }),
  validator(
    'param',
    v.object({
      videoIdOrUUID: v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          v.metadata({ examples: [42] }),
        ),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  validator(
    'query',
    v.object({
      videoFileIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      videoFileToken: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
