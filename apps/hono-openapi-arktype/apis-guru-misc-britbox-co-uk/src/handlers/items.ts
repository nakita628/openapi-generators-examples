import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ItemDetailSchema,
  ItemListSchema,
  MediaFileSchema,
  NextPlaybackItemSchema,
  ServiceErrorSchema,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/items/:id',
    describeRoute({
      description: 'Returns the details of an item with the specified id.',
      operationId: 'getItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemDetailSchema) } },
          description: 'The item requested',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'max_rating?': 'string',
        'expand?': "'all' | 'children' | 'ancestors' | 'parent'",
        'select_season?': "'first' | 'latest'",
        'use_custom_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'device?': 'string',
        'sub?': 'string',
        'segments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/children',
    describeRoute({
      description:
        'Returns the List of child summary items under an item.\n\nIf the item is a Season then the children will be episodes and ordered by episode number.\n\nIf the item is a Show then the children will be Seasons and ordered by season number.\n\nReturns 404 if no children found.\n',
      operationId: 'getItemChildrenList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'max_rating?': 'string',
        'order?': "'asc' | 'desc'",
        'device?': 'string',
        'sub?': 'string',
        'segments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/related',
    describeRoute({
      description:
        'Returns the list of items related to the parent item.\n\nNote for now, due to the size of the list being unknown, only a single page will be returned.\n',
      operationId: 'getItemRelatedList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemListSchema) } },
          description: 'The list of items requested.',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'max_rating?': 'string',
        'device?': 'string',
        'sub?': 'string',
        'segments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id/videos',
    describeRoute({
      description:
        'Get the free / public video files associated with an item given maximum resolution,\ndevice type and one or more delivery types.\n\nReturns an array of video file objects which each include a url to a video.\n\nThe first entry in the array contains what is predicted to be the best match.\nThe remainder of the entries, if any, may contain resolutions below what was\nrequests. For example if you request HD-720 the response may also contain\nSD entries.\n\nIf you specify multiple delivery types, then the response array will insert\ntypes in the order you specify them in the query. For example `stream,progressive`\nwould return an array with 0 or more stream files followed by 0 or more progressive files.\n\nIf no files are found a 404 is returned.\n',
      operationId: 'getPublicItemMediaFiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MediaFileSchema).array()) } },
          description:
            'The list of video files available.\nThe first entry containing what is predicted to be the best match.\n',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        delivery: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'stream' | 'progressive' | 'download'").array(),
        ),
        resolution: "'HD-4K' | 'HD-1080' | 'HD-720' | 'SD' | 'External'",
        'formats?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'mp4' | 'mpd' | 'hls' | 'external'").array(),
        ),
        'device?': 'string',
        'sub?': 'string',
        'segments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:itemId/next',
    describeRoute({
      description:
        'Identical to GET /account/profile/items/{itemId}/next route but for users\nthat are not logged in i.e. this endpoint does not require authorisation\n',
      operationId: 'getAnonNextPlaybackItem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NextPlaybackItemSchema) } },
          description: 'The detail of the next item to play.',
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
    validator('param', type({ itemId: 'string' })),
    validator(
      'query',
      type({
        'max_rating?': 'string',
        'expand?': "'parent' | 'ancestors'",
        'device?': 'string',
        'segments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
