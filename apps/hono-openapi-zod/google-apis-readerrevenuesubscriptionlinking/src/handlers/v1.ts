import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeleteReaderResponseSchema, ReaderEntitlementsSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    describeRoute({
      description:
        'Gets the reader entitlements for a publication reader. - Returns PERMISSION_DENIED if the caller does not have access. - Returns NOT_FOUND if the reader does not exist.',
      operationId: 'readerrevenuesubscriptionlinking.publications.readers.getEntitlements',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReaderEntitlementsSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['publications'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:name',
    describeRoute({
      description:
        'Removes a publication reader, effectively severing the association with a Google user. If `force` is set to true, any entitlements for this reader will also be deleted. (Otherwise, the request will only work if the reader has no entitlements.) - If the reader does not exist, return NOT_FOUND. - Return FAILED_PRECONDITION if the force field is false (or unset) and entitlements are present.',
      operationId: 'readerrevenuesubscriptionlinking.publications.readers.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeleteReaderResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['publications'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:name',
    describeRoute({
      description:
        'Updates the reader entitlements for a publication reader. The entire reader entitlements will be overwritten by the new reader entitlements in the payload, like a PUT. - Returns PERMISSION_DENIED if the caller does not have access. - Returns NOT_FOUND if the reader does not exist.',
      operationId: 'readerrevenuesubscriptionlinking.publications.readers.updateEntitlements',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReaderEntitlementsSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['publications'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
      }),
    ),
    validator('json', ReaderEntitlementsSchema),
    (c) => { throw new Error('Not implemented') },
  )
