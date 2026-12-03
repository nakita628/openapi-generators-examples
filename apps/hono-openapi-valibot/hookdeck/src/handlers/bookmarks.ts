import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  APIErrorResponseSchema,
  BookmarkSchema,
  BookmarkPaginatedResultSchema,
  RawBodySchema,
  EventArraySchema,
  DeletedBookmarkResponseSchema,
} from '../components'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    describeRoute({
      operationId: 'getBookmarks',
      summary: 'Get bookmarks',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'List of bookmarks',
          content: { 'application/json': { schema: resolver(BookmarkPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
                ),
              ),
            ]),
            v.description('Filter by bookmark IDs'),
          ),
          name: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Bookmark name'),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                    v.description('Bookmark name'),
                  ),
                ),
              ),
            ]),
            v.description('Filter by bookmark name'),
          ),
          webhook_id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
                ),
              ),
            ]),
            v.description('Filter by associated connection ID'),
          ),
          event_data_id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
                ),
              ),
            ]),
            v.description('Filter by associated event data ID'),
          ),
          label: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
                ),
              ),
            ]),
            v.description('Filter by label'),
          ),
          last_used_at: v.pipe(
            v.union([
              v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('Last used date'),
              ),
              v.partial(
                v.strictObject({
                  gt: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  gte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  le: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
            ]),
            v.description('Filter by last used date'),
          ),
          order_by: v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks',
    describeRoute({
      operationId: 'createBookmark',
      summary: 'Create a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A single bookmark',
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.strictObject({
        event_data_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('ID of the event data to bookmark'),
        ),
        webhook_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('ID of the associated connection'),
        ),
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Descriptive name of the bookmark'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique, human-friendly name for the bookmark'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:id',
    describeRoute({
      operationId: 'getBookmark',
      summary: 'Get a single bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A single bookmark',
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bookmarks/:id',
    describeRoute({
      operationId: 'updateBookmark',
      summary: 'Update a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A single bookmark',
          content: { 'application/json': { schema: resolver(BookmarkSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          event_data_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('ID of the event data to bookmark'),
          ),
          webhook_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('ID of the associated connection'),
          ),
          label: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Descriptive name of the bookmark'),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique, human-friendly name for the bookmark'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bookmarks/:id',
    describeRoute({
      operationId: 'deleteBookmark',
      summary: 'Delete a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: "An object with deleted bookmark's id",
          content: { 'application/json': { schema: resolver(DeletedBookmarkResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bookmarks/:id/raw_body',
    describeRoute({
      operationId: 'getBookmarkRawBody',
      summary: 'Get a bookmark raw body data',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'A request raw body data',
          content: { 'application/json': { schema: resolver(RawBodySchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bookmarks/:id/trigger',
    describeRoute({
      operationId: 'triggerBookmark',
      summary: 'Trigger a bookmark',
      description: '',
      tags: ['Bookmarks'],
      responses: {
        '200': {
          description: 'Array of created events',
          content: { 'application/json': { schema: resolver(EventArraySchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          target: v.pipe(v.picklist(['http', 'cli']), v.description('Bookmark target')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
