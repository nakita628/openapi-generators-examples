import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PlacePhotoLookupContentListingSchema, GenericErrorResponse } from '../components'

export const placeLookupHandler = new Hono().get(
  '/place-lookup/:place-lookupID/photo/:photoID/content',
  describeRoute({
    description: 'View endpoint for place opening periods.',
    operationId: 'List_all_Content_for_PlaceLookup_Photo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(v.array(PlacePhotoLookupContentListingSchema)) },
        },
        description: 'View endpoint for place opening periods.',
        headers: {
          'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
          'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
          'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
        },
      },
      '400': GenericErrorResponse,
    },
    summary: '',
    tags: ['content'],
  }),
  validator(
    'param',
    v.object({
      'place-lookupID': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      photoID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      'cache-control': v.optional(v.string()),
      'user-agent': v.string(),
      'x-bunq-language': v.optional(v.string()),
      'x-bunq-region': v.optional(v.string()),
      'x-bunq-client-request-id': v.optional(v.string()),
      'x-bunq-geolocation': v.optional(v.string()),
      'x-bunq-client-authentication': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
