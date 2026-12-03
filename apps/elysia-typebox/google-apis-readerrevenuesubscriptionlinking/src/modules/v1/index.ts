import { Elysia } from 'elysia'
import {
  DeleteReaderResponseSchema,
  EntitlementSchema,
  ReaderEntitlementsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    DeleteReaderResponse: DeleteReaderResponseSchema,
    Entitlement: EntitlementSchema,
    ReaderEntitlements: ReaderEntitlementsSchema,
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.readerrevenuesubscriptionlinkingPublicationsReadersGetEntitlementsParams,
    query: V1Model.readerrevenuesubscriptionlinkingPublicationsReadersGetEntitlementsQuery,
    response: { 200: 'ReaderEntitlements' },
    detail: {
      tags: ['publications'],
      description:
        'Gets the reader entitlements for a publication reader. - Returns PERMISSION_DENIED if the caller does not have access. - Returns NOT_FOUND if the reader does not exist.',
      operationId: 'readerrevenuesubscriptionlinking.publications.readers.getEntitlements',
    },
  })
  .delete('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.readerrevenuesubscriptionlinkingPublicationsReadersDeleteParams,
    query: V1Model.readerrevenuesubscriptionlinkingPublicationsReadersDeleteQuery,
    response: { 200: 'DeleteReaderResponse' },
    detail: {
      tags: ['publications'],
      description:
        'Removes a publication reader, effectively severing the association with a Google user. If `force` is set to true, any entitlements for this reader will also be deleted. (Otherwise, the request will only work if the reader has no entitlements.) - If the reader does not exist, return NOT_FOUND. - Return FAILED_PRECONDITION if the force field is false (or unset) and entitlements are present.',
      operationId: 'readerrevenuesubscriptionlinking.publications.readers.delete',
    },
  })
  .patch('/v1/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.readerrevenuesubscriptionlinkingPublicationsReadersUpdateEntitlementsParams,
    query: V1Model.readerrevenuesubscriptionlinkingPublicationsReadersUpdateEntitlementsQuery,
    body: 'ReaderEntitlements',
    response: { 200: 'ReaderEntitlements' },
    detail: {
      tags: ['publications'],
      description:
        'Updates the reader entitlements for a publication reader. The entire reader entitlements will be overwritten by the new reader entitlements in the payload, like a PUT. - Returns PERMISSION_DENIED if the caller does not have access. - Returns NOT_FOUND if the reader does not exist.',
      operationId: 'readerrevenuesubscriptionlinking.publications.readers.updateEntitlements',
    },
  })
