import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MediaRequestSchema, PageInfoSchema } from '../components'

export const requestHandler = new Hono()
  .get(
    '/request',
    describeRoute({
      summary: 'Get all requests',
      description:
        "Returns all requests if the user has the `ADMIN` or `MANAGE_REQUESTS` permissions. Otherwise, only the logged-in user's requests are returned.\n\nIf the `requestedBy` parameter is specified, only requests from that particular user ID will be returned.\n",
      tags: ['request'],
      responses: {
        '200': {
          description: 'Requests returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pageInfo: PageInfoSchema.exactOptional(),
                  results: z.array(MediaRequestSchema).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        take: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [20] }),
          )
          .exactOptional(),
        skip: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [0] }),
          )
          .exactOptional(),
        filter: z
          .enum([
            'all',
            'approved',
            'available',
            'pending',
            'processing',
            'unavailable',
            'failed',
            'deleted',
            'completed',
          ])
          .nullable()
          .exactOptional(),
        sort: z.enum(['added', 'modified']).default('added').exactOptional(),
        requestedBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ examples: [1] }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request',
    describeRoute({
      summary: 'Create new request',
      description:
        'Creates a new request with the provided media ID and type. The `REQUEST` permission is required.\n\nIf the user has the `ADMIN` or `AUTO_APPROVE` permissions, their request will be auomatically approved.\n',
      tags: ['request'],
      responses: {
        '201': {
          description: 'Succesfully created the request',
          content: { 'application/json': { schema: resolver(MediaRequestSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.object({
        mediaType: z.enum(['movie', 'tv']).meta({ examples: ['movie'] }),
        mediaId: z.number().meta({ examples: [123] }),
        tvdbId: z
          .number()
          .meta({ examples: [123] })
          .exactOptional(),
        seasons: z.xor([z.array(z.number().min(0)), z.literal('all')]).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/request/count',
    describeRoute({
      summary: 'Gets request counts',
      description: 'Returns the number of pending and approved requests.\n',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Request counts returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  total: z.number().exactOptional(),
                  movie: z.number().exactOptional(),
                  tv: z.number().exactOptional(),
                  pending: z.number().exactOptional(),
                  approved: z.number().exactOptional(),
                  declined: z.number().exactOptional(),
                  processing: z.number().exactOptional(),
                  available: z.number().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/request/:requestId',
    describeRoute({
      summary: 'Get MediaRequest',
      description: 'Returns a specific MediaRequest in a JSON object.',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Succesfully returns request',
          content: { 'application/json': { schema: resolver(MediaRequestSchema) } },
        },
      },
    }),
    validator('param', z.object({ requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/request/:requestId',
    describeRoute({
      summary: 'Update MediaRequest',
      description:
        'Updates a specific media request and returns the request in a JSON object. Requires the `MANAGE_REQUESTS` permission.',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Succesfully updated request',
          content: { 'application/json': { schema: resolver(MediaRequestSchema) } },
        },
      },
    }),
    validator('param', z.object({ requestId: z.string() })),
    validator(
      'json',
      z.object({
        mediaType: z.enum(['movie', 'tv']),
        seasons: z.array(z.number().min(0)).exactOptional(),
        is4k: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        serverId: z.number().exactOptional(),
        profileId: z.number().exactOptional(),
        rootFolder: z.string().exactOptional(),
        languageProfileId: z.number().exactOptional(),
        userId: z.number().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/request/:requestId',
    describeRoute({
      summary: 'Delete request',
      description:
        'Removes a request. If the user has the `MANAGE_REQUESTS` permission, any request can be removed. Otherwise, only pending requests can be removed.',
      tags: ['request'],
      responses: { '204': { description: 'Succesfully removed request' } },
    }),
    validator('param', z.object({ requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/retry',
    describeRoute({
      summary: 'Retry failed request',
      description:
        'Retries a request by resending requests to Sonarr or Radarr.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n',
      tags: ['request'],
      responses: {
        '200': {
          description: 'Retry triggered',
          content: { 'application/json': { schema: resolver(MediaRequestSchema) } },
        },
      },
    }),
    validator('param', z.object({ requestId: z.string().meta({ examples: ['1'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/:status',
    describeRoute({
      summary: "Update a request's status",
      description:
        "Updates a request's status to approved or declined. Also returns the request in a JSON object.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n",
      tags: ['request'],
      responses: {
        '200': {
          description: 'Request status changed',
          content: { 'application/json': { schema: resolver(MediaRequestSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        requestId: z.string().meta({ examples: ['1'] }),
        status: z.enum(['approve', 'decline']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
