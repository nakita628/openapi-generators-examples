import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      videoIdOrUUID: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          UUIDv4Schema,
          ShortUUIDSchema,
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  ),
  validator(
    'query',
    type({
      videoFileIds: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'videoFileToken?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
