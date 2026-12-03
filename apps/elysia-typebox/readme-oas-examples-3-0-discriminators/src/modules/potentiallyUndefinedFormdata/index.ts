import { Elysia, t } from 'elysia'
import {
  ApplicationApprovedEventSchema,
  ApplicationDeniedEventSchema,
  BaseBuyerWebhookEventSchema,
  BasePurchaseWebhookEventSchema,
  BaseWebhookEventSchema,
} from '../../components/schemas'
import { PotentiallyUndefinedFormdataModel } from './model'

export const potentiallyUndefinedFormdata = new Elysia()
  .model({
    ApplicationApprovedEvent: ApplicationApprovedEventSchema,
    ApplicationDeniedEvent: ApplicationDeniedEventSchema,
    BaseBuyerWebhookEvent: BaseBuyerWebhookEventSchema,
    BasePurchaseWebhookEvent: BasePurchaseWebhookEventSchema,
    BaseWebhookEvent: BaseWebhookEventSchema,
  })
  .post('/potentially-undefined-formData', ({ body }) => { throw new Error('Not implemented') }, {
    body: PotentiallyUndefinedFormdataModel.postPotentiallyUndefinedFormDataBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Quirks'],
      summary: 'Handling for potentially undefined formData',
      description:
        'This operation contains a schema that at one point produced an edgecase within the form system where `formData` was `undefined`.',
      operationId: 'postPotentiallyUndefinedFormData',
    },
  })
