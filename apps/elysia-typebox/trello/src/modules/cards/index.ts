import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  AttachmentSchema,
  CardSchema,
  CheckItemSchema,
  ChecklistSchema,
  ColorSchema,
  CustomFieldItemsSchema,
  LabelSchema,
  LimitsSchema,
  LimitsObjectSchema,
  TrelloIDSchema,
} from '../../components/schemas'
import { CardsModel } from './model'

export const cards = new Elysia()
  .model({
    Action: ActionSchema,
    Attachment: AttachmentSchema,
    Card: CardSchema,
    CheckItem: CheckItemSchema,
    Checklist: ChecklistSchema,
    Color: ColorSchema,
    CustomFieldItems: CustomFieldItemsSchema,
    Label: LabelSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    TrelloID: TrelloIDSchema,
  })
  .post('/cards', ({ query }) => { throw new Error('Not implemented') }, {
    query: CardsModel.postCardsQuery,
    response: { 200: 'Card' },
    detail: {
      tags: [],
      summary: 'Create a new Card',
      description:
        'Create a new card. Query parameters may also be replaced with a JSON request body instead.',
      operationId: 'post-cards',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdParams,
    query: CardsModel.getCardsIdQuery,
    response: { 200: 'Card' },
    detail: {
      tags: [],
      summary: 'Get a Card',
      description: 'Get a card by its ID',
      operationId: 'get-cards-id',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/cards/:idCard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.putCardsIdParams,
    query: CardsModel.putCardsIdQuery,
    response: { 200: 'Card' },
    detail: {
      tags: [],
      summary: 'Update a Card',
      description:
        'Update a card. Query parameters may also be replaced with a JSON request body instead.',
      operationId: 'put-cards-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Card',
      description: 'Delete a Card',
      operationId: 'delete-cards-id',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdFieldParams,
    response: { 200: 'Card' },
    detail: {
      tags: [],
      summary: 'Get a field on a Card',
      description: 'Get a specific property of a card',
      operationId: 'get-cards-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/cards/:idCard/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdActionsParams,
    query: CardsModel.getCardsIdActionsQuery,
    response: { 200: CardsModel.getCardsIdActionsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Actions on a Card',
      description:
        'List the Actions on a Card. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-cards-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/cards/:idCard/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdAttachmentsParams,
    query: CardsModel.getCardsIdAttachmentsQuery,
    response: { 200: CardsModel.getCardsIdAttachmentsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Attachments on a Card',
      description: 'List the attachments on a card',
      operationId: 'get-cards-id-attachments',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/cards/:idCard/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdAttachmentsParams,
    query: CardsModel.postCardsIdAttachmentsQuery,
    response: { 200: CardsModel.postCardsIdAttachmentsResponse200 },
    detail: {
      tags: [],
      summary: 'Create Attachment On Card',
      description:
        'Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to remix the project in order to view it.',
      operationId: 'post-cards-id-attachments',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/attachments/:idAttachment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdAttachmentsIdattachmentParams,
    query: CardsModel.getCardsIdAttachmentsIdattachmentQuery,
    response: { 200: CardsModel.getCardsIdAttachmentsIdattachmentResponse200 },
    detail: {
      tags: [],
      summary: 'Get an Attachment on a Card',
      description: 'Get a specific Attachment on a Card.',
      operationId: 'get-cards-id-attachments-idattachment',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/attachments/:idAttachment', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deletedCardsIdAttachmentsIdattachmentParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete an Attachment on a Card',
      description: 'Delete an Attachment',
      operationId: 'deleted-cards-id-attachments-idattachment',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdBoardParams,
    query: CardsModel.getCardsIdBoardQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the Board the Card is on',
      description: 'Get the board a card is on',
      operationId: 'get-cards-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/cards/:idCard/checkItemStates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdCheckitemstatesParams,
    query: CardsModel.getCardsIdCheckitemstatesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get checkItems on a Card',
      description: 'Get the completed checklist items on a card',
      operationId: 'get-cards-id-checkitemstates',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/cards/:idCard/checklists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdChecklistsParams,
    query: CardsModel.getCardsIdChecklistsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Checklists on a Card',
      description: 'Get the checklists on a card',
      operationId: 'get-cards-id-checklists',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/cards/:idCard/checklists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdChecklistsParams,
    query: CardsModel.postCardsIdChecklistsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create Checklist on a Card',
      description: 'Create a new checklist on a card',
      operationId: 'post-cards-id-checklists',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/checkItem/:idCheckItem', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdCheckitemIdcheckitemParams,
    query: CardsModel.getCardsIdCheckitemIdcheckitemQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get checkItem on a Card',
      description: 'Get a specific checkItem on a card',
      operationId: 'get-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/cards/:idCard/checkItem/:idCheckItem', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.putCardsIdCheckitemIdcheckitemParams,
    query: CardsModel.putCardsIdCheckitemIdcheckitemQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a checkItem on a Card',
      description: 'Update an item in a checklist on a card.',
      operationId: 'put-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/checkItem/:idCheckItem', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdCheckitemIdcheckitemParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete checkItem on a Card',
      description: 'Delete a checklist item',
      operationId: 'delete-cards-id-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdListParams,
    query: CardsModel.getCardsIdListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the List of a Card',
      description: 'Get the list a card is in',
      operationId: 'get-cards-id-list',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/cards/:idCard/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdMembersParams,
    query: CardsModel.getCardsIdMembersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the Members of a Card',
      description: 'Get the members on a card',
      operationId: 'get-cards-id-members',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/cards/:idCard/membersVoted', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdMembersvotedParams,
    query: CardsModel.getCardsIdMembersvotedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Members who have voted on a Card',
      description: 'Get the members who have voted on a card',
      operationId: 'get-cards-id-membersvoted',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/cards/:idCard/membersVoted', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.cardsidmembersvoted1Params,
    query: CardsModel.cardsidmembersvoted1Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Add Member vote to Card',
      description: 'Vote on the card for a given member.',
      operationId: 'cardsidmembersvoted-1',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/pluginData', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdPlugindataParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get pluginData on a Card',
      description: 'Get any shared pluginData on a card.',
      operationId: 'get-cards-id-plugindata',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/cards/:idCard/stickers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdStickersParams,
    query: CardsModel.getCardsIdStickersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Stickers on a Card',
      description: 'Get the stickers on a card',
      operationId: 'get-cards-id-stickers',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/cards/:idCard/stickers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdStickersParams,
    query: CardsModel.postCardsIdStickersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Add a Sticker to a Card',
      description: 'Add a sticker to a card',
      operationId: 'post-cards-id-stickers',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/stickers/:idSticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdStickersIdstickerParams,
    query: CardsModel.getCardsIdStickersIdstickerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a Sticker on a Card',
      description: 'Get a specific sticker on a card',
      operationId: 'get-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/cards/:idCard/stickers/:idSticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.putCardsIdStickersIdstickerParams,
    query: CardsModel.putCardsIdStickersIdstickerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a Sticker on a Card',
      description: 'Update a sticker on a card',
      operationId: 'put-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/stickers/:idSticker', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdStickersIdstickerParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Sticker on a Card',
      description: 'Remove a sticker from the card',
      operationId: 'delete-cards-id-stickers-idsticker',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/cards/:idCard/actions/:idAction/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.putCardsIdActionsIdactionCommentsParams,
    query: CardsModel.putCardsIdActionsIdactionCommentsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update Comment Action on a Card',
      description: 'Update an existing comment',
      operationId: 'put-cards-id-actions-idaction-comments',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/actions/:idAction/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdActionsIdCommentsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a comment on a Card',
      description: 'Delete a comment',
      operationId: 'delete-cards-id-actions-id-comments',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/cards/:idCard/customField/:idCustomField/item', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.putCardsIdcardCustomfieldIdcustomfieldItemParams,
    body: CardsModel.putCardsIdcardCustomfieldIdcustomfieldItemBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update Custom Field item on Card',
      description:
        'Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      operationId: 'put-cards-idcard-customfield-idcustomfield-item',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/cards/:idCard/customFields', ({ body }) => { throw new Error('Not implemented') }, {
    body: CardsModel.putCardsIdcardCustomfieldsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update Multiple Custom Field items on Card',
      description:
        'Setting, updating, and removing the values for multiple Custom Fields on a card. For more details on updating custom fields check out the [Getting Started With Custom Fields](/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)',
      operationId: 'put-cards-idcard-customfields',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/cards/:idCard/customFieldItems', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsIdCustomfielditemsParams,
    response: { 200: CardsModel.getCardsIdCustomfielditemsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Custom Field Items for a Card',
      description: 'Get the custom field items for a card.',
      operationId: 'get-cards-id-customfielditems',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/cards/:idCard/actions/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdActionsCommentsParams,
    query: CardsModel.postCardsIdActionsCommentsQuery,
    response: { 200: 'Action' },
    detail: {
      tags: [],
      summary: 'Add a new comment to a Card',
      description: 'Add a new comment to a card',
      operationId: 'post-cards-id-actions-comments',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/cards/:idCard/idLabels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdIdlabelsParams,
    query: CardsModel.postCardsIdIdlabelsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Add a Label to a Card',
      description: 'Add a label to a card',
      operationId: 'post-cards-id-idlabels',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/cards/:idCard/idMembers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdIdmembersParams,
    query: CardsModel.postCardsIdIdmembersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Add a Member to a Card',
      description: 'Add a member to a card',
      operationId: 'post-cards-id-idmembers',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/cards/:idCard/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdLabelsParams,
    query: CardsModel.postCardsIdLabelsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a new Label on a Card',
      description: 'Create a new label for the board and add it to the given card.',
      operationId: 'post-cards-id-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/cards/:idCard/markAssociatedNotificationsRead', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.postCardsIdMarkassociatednotificationsreadParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Mark a Card's Notifications as read",
      description: 'Mark notifications about this card as read',
      operationId: 'post-cards-id-markassociatednotificationsread',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/idLabels/:idLabel', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdIdlabelsIdlabelParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove a Label from a Card',
      description: 'Remove a label from a card',
      operationId: 'delete-cards-id-idlabels-idlabel',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/idMembers/:idMember', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteIdIdmembersIdmemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove a Member from a Card',
      description: 'Remove a member from a card',
      operationId: 'delete-id-idmembers-idmember',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/membersVoted/:idMember', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdMembersvotedIdmemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Remove a Member's Vote on a Card",
      description: "Remove a member's vote from a card",
      operationId: 'delete-cards-id-membersvoted-idmember',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.putCardsIdcardChecklistIdchecklistCheckitemIdcheckitemParams,
    query: CardsModel.putCardsIdcardChecklistIdchecklistCheckitemIdcheckitemQuery,
    response: { 200: 'CheckItem' },
    detail: {
      tags: [],
      summary: 'Update Checkitem on Checklist on Card',
      description: 'Update an item in a checklist on a card.',
      operationId: 'put-cards-idcard-checklist-idchecklist-checkitem-idcheckitem',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .delete('/cards/:idCard/checklists/:idChecklist', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdChecklistsIdchecklistParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Checklist on a Card',
      description: 'Delete a checklist from a card',
      operationId: 'delete-cards-id-checklists-idchecklist',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
