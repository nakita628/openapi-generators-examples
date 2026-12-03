import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PlacePhotoLookupContentListingSchema, GenericErrorResponse } from '../components'

export const placeLookupHandler = new Hono().get(
  '/place-lookup/:place-lookupID/photo/:photoID/content',
  describeRoute({
    description: 'View endpoint for place opening periods.',
    operationId: 'List_all_Content_for_PlaceLookup_Photo',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.array(PlacePhotoLookupContentListingSchema)) },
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
    z.object({
      'place-lookupID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      photoID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  validator(
    'header',
    z.object({
      'cache-control': z.string().exactOptional(),
      'user-agent': z.string(),
      'x-bunq-language': z.string().exactOptional(),
      'x-bunq-region': z.string().exactOptional(),
      'x-bunq-client-request-id': z.string().exactOptional(),
      'x-bunq-geolocation': z.string().exactOptional(),
      'x-bunq-client-authentication': z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
