import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotFoundSchema,
  RawStatisticsListLiveStreamAnalyticsResponseSchema,
  RawStatisticsListPlayerSessionEventsResponseSchema,
  RawStatisticsListSessionsResponseSchema,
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

export const analyticsHandler = new Hono()
  .get(
    '/analytics/live-streams/:liveStreamId',
    describeRoute({
      operationId: 'GET_analytics-live-streams-liveStreamId',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        client: { name: 'Firefox', type: 'browser', version: '61.0' },
                        device: { model: 'unknown', type: 'desktop', vendor: 'unknown' },
                        location: { city: 'Paris', country: 'France' },
                        os: { name: 'unknown', shortname: 'unknown', version: 'unknown' },
                        referrer: {
                          medium: 'unknown',
                          searchTerm: 'unknown',
                          source: 'unknown',
                          url: 'unknown',
                        },
                        session: {
                          endedAt: '2018-09-11T14:47:22.186+00',
                          loadedAt: '2018-09-11T13:04:37.89+00',
                          sessionId: 'ps4zRWVOv2If2vzKJLMr3jQo',
                        },
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 1,
                      itemsTotal: 1,
                      links: [
                        {
                          rel: 'self',
                          uri: '/analytics/sessions/ps4zRWVOv2If2vzKJLMr3jQo?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'first',
                          uri: '/analytics/sessions/ps4zRWVOv2If2vzKJLMr3jQo?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'last',
                          uri: '/analytics/sessions/ps4zRWVOv2If2vzKJLMr3jQo?currentPage=1&pageSize=25',
                        },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(RawStatisticsListLiveStreamAnalyticsResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'liveStreamId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List live stream player sessions',
      tags: ['Analytics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ liveStreamId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Optional(Type.String()),
          currentPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/sessions/:sessionId/events',
    describeRoute({
      description: "Useful to track and measure video's engagement.",
      operationId: 'GET_analytics-sessions-sessionId-events',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      { at: 0, emittedAt: '2020-09-15T09:47:42+00:00', type: 'ready' },
                      { at: 0, emittedAt: '2020-09-15T21:35:57+00:00', type: 'play' },
                      { at: 7, emittedAt: '2020-09-15T21:36:05+00:00', type: 'pause' },
                      { at: 21, emittedAt: '2020-09-15T21:36:19+00:00', type: 'resume' },
                      {
                        emittedAt: '2020-09-15T21:36:19+00:00',
                        from: 7,
                        to: 21,
                        type: 'seek.forward',
                      },
                      { at: 30, emittedAt: '2020-09-15T21:36:28+00:00', type: 'end' },
                      { at: 0, emittedAt: '2020-09-15T21:36:29+00:00', type: 'play' },
                      {
                        emittedAt: '2020-09-15T21:36:29+00:00',
                        from: 30,
                        to: 0,
                        type: 'seek.backward',
                      },
                      { at: 21, emittedAt: '2020-09-15T21:36:29+00:00', type: 'pause' },
                      { at: 21, emittedAt: '2020-09-15T21:36:30+00:00', type: 'resume' },
                      {
                        emittedAt: '2020-09-15T21:36:30+00:00',
                        from: 0,
                        to: 21,
                        type: 'seek.forward',
                      },
                      { at: 20, emittedAt: '2020-09-15T21:36:33+00:00', type: 'pause' },
                      { at: 20, emittedAt: '2020-09-15T21:36:33+00:00', type: 'resume' },
                      {
                        emittedAt: '2020-09-15T21:36:33+00:00',
                        from: 24,
                        to: 20,
                        type: 'seek.backward',
                      },
                      { at: 17, emittedAt: '2020-09-15T21:36:39+00:00', type: 'pause' },
                      { at: 17, emittedAt: '2020-09-15T21:36:39+00:00', type: 'resume' },
                      {
                        emittedAt: '2020-09-15T21:36:39+00:00',
                        from: 17,
                        to: 17,
                        type: 'seek.forward',
                      },
                      { at: 19, emittedAt: '2020-09-15T21:36:41+00:00', type: 'pause' },
                      { at: 0, emittedAt: '2020-09-17T09:20:47+00:00', type: 'ready' },
                      { at: 0, emittedAt: '2020-09-17T09:41:01+00:00', type: 'ready' },
                      { at: 0, emittedAt: '2020-09-17T09:41:08+00:00', type: 'ready' },
                      { at: 0, emittedAt: '2020-09-17T09:41:10+00:00', type: 'play' },
                      { at: 1, emittedAt: '2020-09-17T09:41:12+00:00', type: 'pause' },
                      { at: 1, emittedAt: '2020-09-17T09:41:13+00:00', type: 'resume' },
                      { at: 3, emittedAt: '2020-09-17T09:41:15+00:00', type: 'pause' },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 25,
                      itemsTotal: 30,
                      links: [
                        {
                          rel: 'self',
                          uri: '/analytics/sessions/ps5ltuhfsTOeh6bP03Tq5OWc/events?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'first',
                          uri: '/analytics/sessions/ps5ltuhfsTOeh6bP03Tq5OWc/events?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'next',
                          uri: '/analytics/sessions/ps5ltuhfsTOeh6bP03Tq5OWc/events?currentPage=2&pageSize=25',
                        },
                        {
                          rel: 'last',
                          uri: '/analytics/sessions/ps5ltuhfsTOeh6bP03Tq5OWc/events?currentPage=2&pageSize=25',
                        },
                      ],
                      pageSize: 25,
                      pagesTotal: 2,
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(RawStatisticsListPlayerSessionEventsResponseSchema),
              ),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List player session events',
      tags: ['Analytics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sessionId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          currentPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/videos/:videoId',
    describeRoute({
      description:
        'Retrieve all available user sessions for a specific video. Tutorials that use the [analytics endpoint](https://api.video/blog/endpoints/analytics).',
      operationId: 'GET_analytics-videos-videoId',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        client: { name: 'Firefox', type: 'browser', version: '67.0' },
                        device: { model: 'unknown', type: 'desktop', vendor: 'Dell' },
                        location: { city: 'Paris', country: 'France' },
                        os: { name: 'Microsoft Windows', shortname: 'W10', version: 'Windows10' },
                        referrer: {
                          medium: 'organic',
                          searchTerm: 'video encoding hosting and delivery',
                          source: 'https://google.com',
                          url: 'https://api.video',
                        },
                        session: {
                          endedAt: '2019-06-24T11:49:19.243+00',
                          loadedAt: '2019-06-24T11:45:01.109+00',
                          sessionId: 'psEmFwGQUAXR2lFHj5nDOpy',
                        },
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 1,
                      itemsTotal: 1,
                      links: [
                        {
                          rel: 'self',
                          uri: '/analytics/sessions/psEmFwGQUAXR2lFHj5nDOpy?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'first',
                          uri: '/analytics/sessions/psEmFwGQUAXR2lFHj5nDOpy?currentPage=1&pageSize=25',
                        },
                        {
                          rel: 'last',
                          uri: '/analytics/sessions/psEmFwGQUAXR2lFHj5nDOpy?currentPage=1&pageSize=25',
                        },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(RawStatisticsListSessionsResponseSchema)),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'videoId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List video player sessions',
      tags: ['Analytics'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ videoId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Optional(Type.String()),
          metadata: Type.Optional(Type.Array(Type.String())),
          currentPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
