import { Elysia, t } from 'elysia'
import {
  DefaultErrorResponseEntitySchema,
  HrefSchema,
  InvalidFieldSchema,
  LinkSchema,
  ListMandatesResponseSchema,
  MandateSchema,
  MandateAccountIdentificationSchema,
  MandateBankAccountSchema,
  MandatePartyIdentificationSchema,
  MandateStatusSchema,
  MandateTypeSchema,
  MandateUpdateSchema,
} from '../../components/schemas'
import { MandatesModel } from './model'

export const mandates = new Elysia()
  .model({
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    Href: HrefSchema,
    InvalidField: InvalidFieldSchema,
    Link: LinkSchema,
    ListMandatesResponse: ListMandatesResponseSchema,
    Mandate: MandateSchema,
    MandateAccountIdentification: MandateAccountIdentificationSchema,
    MandateBankAccount: MandateBankAccountSchema,
    MandatePartyIdentification: MandatePartyIdentificationSchema,
    MandateStatus: MandateStatusSchema,
    MandateType: MandateTypeSchema,
    MandateUpdate: MandateUpdateSchema,
  })
  .get('/mandates', ({ query }) => { throw new Error('Not implemented') }, {
    query: MandatesModel.getMandatesQuery,
    response: {
      200: 'ListMandatesResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Direct debit mandates'],
      summary: 'Get a list of mandates',
      description:
        'Returns a list of all [direct debit mandates](https://docs.adyen.com/business-accounts/accept-direct-debits-uk) created for a business account.',
      operationId: 'get-mandates',
    },
  })
  .get('/mandates/:mandateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MandatesModel.getMandatesMandateIdParams,
    response: {
      200: 'Mandate',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Direct debit mandates'],
      summary: 'Get a specific mandate',
      description:
        'Returns the details of the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      operationId: 'get-mandates-mandateId',
    },
  })
  .patch('/mandates/:mandateId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MandatesModel.patchMandatesMandateIdParams,
    body: 'MandateUpdate',
    response: {
      202: t.Void(),
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Direct debit mandates'],
      summary: 'Amend a mandate',
      description:
        'Amend the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      operationId: 'patch-mandates-mandateId',
    },
  })
  .post('/mandates/:mandateId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: MandatesModel.postMandatesMandateIdCancelParams,
    response: {
      202: t.Void(),
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Direct debit mandates'],
      summary: 'Cancel a mandate',
      description:
        'Cancel a specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
      operationId: 'post-mandates-mandateId-cancel',
    },
  })
