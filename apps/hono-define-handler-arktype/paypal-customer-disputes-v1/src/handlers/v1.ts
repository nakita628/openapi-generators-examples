import { Hono } from 'hono'
import {
  getV1CustomerDisputesHandler,
  getV1CustomerDisputesIdHandler,
  patchV1CustomerDisputesIdHandler,
  postV1CustomerDisputesIdProvideEvidenceHandler,
  postV1CustomerDisputesIdAppealHandler,
  postV1CustomerDisputesIdAcceptClaimHandler,
  postV1CustomerDisputesIdAdjudicateHandler,
  postV1CustomerDisputesIdRequireEvidenceHandler,
  postV1CustomerDisputesIdEscalateHandler,
  postV1CustomerDisputesIdSendMessageHandler,
  postV1CustomerDisputesIdMakeOfferHandler,
  postV1CustomerDisputesIdAcceptOfferHandler,
  postV1CustomerDisputesIdDenyOfferHandler,
  postV1CustomerDisputesIdAcknowledgeReturnItemHandler,
  postV1CustomerDisputesIdProvideSupportingInfoHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/customer/disputes',
    getV1CustomerDisputesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/customer/disputes/:id',
    getV1CustomerDisputesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/customer/disputes/:id',
    patchV1CustomerDisputesIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/provide-evidence',
    postV1CustomerDisputesIdProvideEvidenceHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/appeal',
    postV1CustomerDisputesIdAppealHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/accept-claim',
    postV1CustomerDisputesIdAcceptClaimHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/adjudicate',
    postV1CustomerDisputesIdAdjudicateHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/require-evidence',
    postV1CustomerDisputesIdRequireEvidenceHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/escalate',
    postV1CustomerDisputesIdEscalateHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/send-message',
    postV1CustomerDisputesIdSendMessageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/make-offer',
    postV1CustomerDisputesIdMakeOfferHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/accept-offer',
    postV1CustomerDisputesIdAcceptOfferHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/deny-offer',
    postV1CustomerDisputesIdDenyOfferHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/acknowledge-return-item',
    postV1CustomerDisputesIdAcknowledgeReturnItemHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customer/disputes/:id/provide-supporting-info',
    postV1CustomerDisputesIdProvideSupportingInfoHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
