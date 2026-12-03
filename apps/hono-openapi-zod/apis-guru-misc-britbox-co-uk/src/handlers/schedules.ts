import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ItemScheduleListSchema, ServiceErrorSchema } from '../components'

export const schedulesHandler = new Hono().get(
  '/schedules',
  describeRoute({
    description:
      "Returns schedules for a defined set of channels over a requested period.\n\nSchedules are requested in hour blocks and returned grouped by the channel\nthey belong to.\n\nFor example, to load 12 hours of schedules for channels `4343` and `5234`,\non 21/2/2017 starting from 08:00.\n\n```\nchannels=4343,5234\ndate=2017-02-21\nhour=8\nduration=12\n```\n\nPlease remember that `date` and `hour` combined represent a normal datetime, \nso they should be converted to UTC on the client - this will help to avoid \nissues with EPG schedules near midnight.\n\nIf a channel id is passed which doesn't exist then this endpoint will\nreturn an empty schedule list for it. If instead we returned 404,\nthis would invalidate all other channel schedules in the same request\nwhich would be unfriendly for clients presenting these channel schedules.\n",
    operationId: 'getSchedules',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ItemScheduleListSchema)) } },
        description:
          'An array of schedule lists for each channel requested.\n\nThe order of the channels will match the order of channel ids passed during the request.\n',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad request.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Not found.',
      },
      '415': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal server error.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Service error.',
      },
    },
    tags: ['content'],
  }),
  validator(
    'query',
    z.object({
      channels: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      date: z.iso.date(),
      hour: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(23),
      ),
      duration: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(-24).max(24),
      ),
      intersect: z.stringbool().default(false).exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
