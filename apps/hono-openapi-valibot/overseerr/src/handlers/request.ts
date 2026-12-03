import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        take: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        filter: v.optional(
          v.nullable(
            v.picklist([
              'all',
              'approved',
              'available',
              'pending',
              'processing',
              'unavailable',
              'failed',
              'deleted',
              'completed',
            ]),
          ),
        ),
        sort: v.optional(v.picklist(['added', 'modified']), 'added'),
        requestedBy: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
              ),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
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
      v.object({
        mediaType: v.pipe(v.picklist(['movie', 'tv']), v.metadata({ examples: ['movie'] })),
        mediaId: v.pipe(v.number(), v.metadata({ examples: [123] })),
        tvdbId: v.optional(v.pipe(v.number(), v.metadata({ examples: [123] }))),
        seasons: v.optional(
          v.union([v.array(v.pipe(v.number(), v.minValue(0))), v.literal('all')]),
        ),
        is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        serverId: v.optional(v.number()),
        profileId: v.optional(v.number()),
        rootFolder: v.optional(v.string()),
        languageProfileId: v.optional(v.number()),
        userId: v.optional(v.nullable(v.number())),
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
                v.partial(
                  v.object({
                    total: v.number(),
                    movie: v.number(),
                    tv: v.number(),
                    pending: v.number(),
                    approved: v.number(),
                    declined: v.number(),
                    processing: v.number(),
                    available: v.number(),
                  }),
                ),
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
    validator('param', v.object({ requestId: v.string() })),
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
    validator('param', v.object({ requestId: v.string() })),
    validator(
      'json',
      v.object({
        mediaType: v.picklist(['movie', 'tv']),
        seasons: v.optional(v.array(v.pipe(v.number(), v.minValue(0)))),
        is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        serverId: v.optional(v.number()),
        profileId: v.optional(v.number()),
        rootFolder: v.optional(v.string()),
        languageProfileId: v.optional(v.number()),
        userId: v.optional(v.nullable(v.number())),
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
    validator('param', v.object({ requestId: v.string() })),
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
    validator(
      'param',
      v.object({ requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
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
      v.object({
        requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        status: v.picklist(['approve', 'decline']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
