import { Elysia, t } from 'elysia'
import {
  ActionConfirmationBodySchema,
  ActionHookActionBodySchema,
  CardActionsSchema,
  CardAuditResponseSchema,
  CardCreateRequestSchema,
  CardDisplayBodySchema,
  CardDisplayPropertySchema,
  CardFetchBodySchema,
  CardFetchBodyPatchSchema,
  CardMigrateViewsRequestSchema,
  CardMigrateViewsResponseSchema,
  CardObjectTypeBodySchema,
  CardPatchRequestSchema,
  DisplayOptionSchema,
  IFrameActionBodySchema,
  IntegratorCardPayloadResponseSchema,
  IntegratorObjectResultSchema,
  ObjectTokenSchema,
  PublicCardFetchBodySchema,
  PublicCardListResponseSchema,
  PublicCardResponseSchema,
  TopLevelActionsSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    ActionConfirmationBody: ActionConfirmationBodySchema,
    ActionHookActionBody: ActionHookActionBodySchema,
    CardActions: CardActionsSchema,
    CardAuditResponse: CardAuditResponseSchema,
    CardCreateRequest: CardCreateRequestSchema,
    CardDisplayBody: CardDisplayBodySchema,
    CardDisplayProperty: CardDisplayPropertySchema,
    CardFetchBody: CardFetchBodySchema,
    CardFetchBodyPatch: CardFetchBodyPatchSchema,
    CardMigrateViewsRequest: CardMigrateViewsRequestSchema,
    CardMigrateViewsResponse: CardMigrateViewsResponseSchema,
    CardObjectTypeBody: CardObjectTypeBodySchema,
    CardPatchRequest: CardPatchRequestSchema,
    DisplayOption: DisplayOptionSchema,
    IFrameActionBody: IFrameActionBodySchema,
    IntegratorCardPayloadResponse: IntegratorCardPayloadResponseSchema,
    IntegratorObjectResult: IntegratorObjectResultSchema,
    ObjectToken: ObjectTokenSchema,
    PublicCardFetchBody: PublicCardFetchBodySchema,
    PublicCardListResponse: PublicCardListResponseSchema,
    PublicCardResponse: PublicCardResponseSchema,
    TopLevelActions: TopLevelActionsSchema,
  })
  .get('/crm/extensions/cards-dev/2026-09/sample-response', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IntegratorCardPayloadResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get sample card detail response',
      description:
        'Returns an example card detail response. This is the payload with displayed details for a card that will be shown to a user. An app should send this in response to the data fetch request.',
      operationId: 'get-/crm/extensions/cards-dev/2026-09/sample-response_getCardsSampleResponse',
    },
  })
  .get('/crm/extensions/cards-dev/2026-09/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExtensionsCardsDev202609AppIdGetAllParams,
    response: { 200: 'PublicCardListResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get all cards',
      description: 'Returns a list of cards for a given app.',
      operationId: 'get-/crm/extensions/cards-dev/2026-09/{appId}_getAll',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/crm/extensions/cards-dev/2026-09/:appId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.postCrmExtensionsCardsDev202609AppIdCreateParams,
    body: 'CardCreateRequest',
    response: { 201: 'PublicCardResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a new card',
      description:
        'Defines a new card that will become active on an account when this app is installed.',
      operationId: 'post-/crm/extensions/cards-dev/2026-09/{appId}_create',
      security: [{ developer_hapikey: [] }],
    },
  })
  .post('/crm/extensions/cards-dev/2026-09/:appId/views/migrate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      CrmModel.postCrmExtensionsCardsDev202609AppIdViewsMigrateCrmV3ExtensionsCardsDevAppIdViewsMigrateParams,
    body: 'CardMigrateViewsRequest',
    response: { 200: 'CardMigrateViewsResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Migrate Card Views',
      description:
        'Swaps a Legacy CRM Card with an App Card in views. Reference the "Migrate a legacy CRM card to an app card" docs for more information',
      operationId:
        'post-/crm/extensions/cards-dev/2026-09/{appId}/views/migrate_/crm/v3/extensions/cards-dev/{appId}/views/migrate',
      security: [{ developer_hapikey: [] }],
    },
  })
  .get('/crm/extensions/cards-dev/2026-09/:appId/:cardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExtensionsCardsDev202609AppIdCardIdGetByIdParams,
    response: { 200: 'PublicCardResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get a card.',
      description: 'Returns the definition for a card with the given ID.',
      operationId: 'get-/crm/extensions/cards-dev/2026-09/{appId}/{cardId}_getById',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/crm/extensions/cards-dev/2026-09/:appId/:cardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmExtensionsCardsDev202609AppIdCardIdArchiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete a card',
      description:
        "Permanently deletes a card definition with the given ID. Once deleted, data fetch requests for this card will no longer be sent to your service. This can't be undone.",
      operationId: 'delete-/crm/extensions/cards-dev/2026-09/{appId}/{cardId}_archive',
      security: [{ developer_hapikey: [] }],
    },
  })
  .patch('/crm/extensions/cards-dev/2026-09/:appId/:cardId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmExtensionsCardsDev202609AppIdCardIdUpdateParams,
    body: 'CardPatchRequest',
    response: { 200: 'PublicCardResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update a card',
      description: 'Update a card definition with new details.',
      operationId: 'patch-/crm/extensions/cards-dev/2026-09/{appId}/{cardId}_update',
      security: [{ developer_hapikey: [] }],
    },
  })
