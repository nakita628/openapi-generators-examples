import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ActionsCommentsSchema,
  CardsSchema,
  CardsActionsCommentsSchema,
  CardsAttachmentsSchema,
  CardsChecklistCheckItemSchema,
  CardsChecklistCheckItemNameSchema,
  CardsChecklistCheckItemPosSchema,
  CardsChecklistCheckItemStateSchema,
  CardsChecklistIdChecklistCurrentCheckItemSchema,
  CardsChecklistsSchema,
  CardsClosedSchema,
  CardsDescSchema,
  CardsDueSchema,
  CardsIdAttachmentCoverSchema,
  CardsIdBoardSchema,
  CardsIdLabelsSchema,
  CardsIdListSchema,
  CardsIdMembersSchema,
  CardsLabelsSchema,
  CardsMembersVotedSchema,
  CardsNameSchema,
  CardsPosSchema,
  CardsStickersSchema,
  CardsSubscribedSchema,
} from '../components'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    describeRoute({
      operationId: 'addCards',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCards()',
      tags: ['card'],
    }),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard',
    describeRoute({
      operationId: 'getCardsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator(
      'query',
      type({
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_memberCreator_fields?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'membersVoted?': 'string',
        'memberVoted_fields?': 'string',
        'checkItemStates?': 'string',
        'checkItemState_fields?': 'string',
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'list?': 'string',
        'list_fields?': 'string',
        'stickers?': 'string',
        'sticker_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard',
    describeRoute({
      operationId: 'updateCardsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard',
    describeRoute({
      operationId: 'deleteCardsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/actions',
    describeRoute({
      operationId: 'getCardsActionsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsActionsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator(
      'query',
      type({
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'format?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'string',
        'idModels?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/actions/comments',
    describeRoute({
      operationId: 'addCardsActionsCommentsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsActionsCommentsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/actions/:idAction/comments',
    describeRoute({
      description: 'This can only be done by the original author of the comment.',
      operationId: 'updateCardsActionsCommentsByIdCardByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsActionsCommentsByIdCardByIdAction()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idAction: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/actions/:idAction/comments',
    describeRoute({
      description:
        'This can only be done by the original author of the comment, or someone with higher permissions than the original author.',
      operationId: 'deleteCardsActionsCommentsByIdCardByIdAction',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsActionsCommentsByIdCardByIdAction()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idAction: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments',
    describeRoute({
      operationId: 'getCardsAttachmentsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsAttachmentsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator(
      'query',
      type({ 'fields?': 'string', 'filter?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/attachments',
    describeRoute({
      operationId: 'addCardsAttachmentsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsAttachmentsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsAttachmentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments/:idAttachment',
    describeRoute({
      operationId: 'getCardsAttachmentsByIdCardByIdAttachment',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsAttachmentsByIdCardByIdAttachment()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idAttachment: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/attachments/:idAttachment',
    describeRoute({
      operationId: 'deleteCardsAttachmentsByIdCardByIdAttachment',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsAttachmentsByIdCardByIdAttachment()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idAttachment: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board',
    describeRoute({
      operationId: 'getCardsBoardByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsBoardByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board/:field',
    describeRoute({
      operationId: 'getCardsBoardByIdCardByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsBoardByIdCardByField()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checkItemStates',
    describeRoute({
      operationId: 'getCardsCheckItemStatesByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsCheckItemStatesByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem',
    describeRoute({
      operationId: 'updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItem()',
      tags: ['card'],
    }),
    validator(
      'param',
      type({ idCard: 'string', idChecklistCurrent: 'string', idCheckItem: 'string' }),
    ),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsChecklistIdChecklistCurrentCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem',
    describeRoute({
      operationId: 'addCardsChecklistCheckItemByIdCardByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsChecklistCheckItemByIdCardByIdChecklist()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsChecklistCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    describeRoute({
      operationId: 'deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItem()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/convertToCard',
    describeRoute({
      operationId: 'addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItem()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/name',
    describeRoute({
      operationId: 'updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItem()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsChecklistCheckItemNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/pos',
    describeRoute({
      operationId: 'updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItem()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsChecklistCheckItemPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/state',
    describeRoute({
      operationId: 'updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItem',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItem()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsChecklistCheckItemStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checklists',
    describeRoute({
      operationId: 'getCardsChecklistsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsChecklistsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklists',
    describeRoute({
      operationId: 'addCardsChecklistsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsChecklistsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklists/:idChecklist',
    describeRoute({
      operationId: 'deleteCardsChecklistsByIdCardByIdChecklist',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsChecklistsByIdCardByIdChecklist()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idChecklist: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/closed',
    describeRoute({
      operationId: 'updateCardsClosedByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsClosedByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/desc',
    describeRoute({
      operationId: 'updateCardsDescByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsDescByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/due',
    describeRoute({
      operationId: 'updateCardsDueByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsDueByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsDueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idAttachmentCover',
    describeRoute({
      operationId: 'updateCardsIdAttachmentCoverByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsIdAttachmentCoverByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsIdAttachmentCoverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idBoard',
    describeRoute({
      operationId: 'updateCardsIdBoardByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsIdBoardByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idLabels',
    describeRoute({
      operationId: 'addCardsIdLabelsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsIdLabelsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsIdLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idLabels/:idLabel',
    describeRoute({
      operationId: 'deleteCardsIdLabelsByIdCardByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsIdLabelsByIdCardByIdLabel()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idLabel: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idList',
    describeRoute({
      operationId: 'updateCardsIdListByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsIdListByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsIdListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idMembers',
    describeRoute({
      operationId: 'updateCardsIdMembersByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsIdMembersByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idMembers',
    describeRoute({
      operationId: 'addCardsIdMembersByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsIdMembersByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idMembers/:idMember',
    describeRoute({
      operationId: 'deleteCardsIdMembersByIdCardByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsIdMembersByIdCardByIdMember()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/labels',
    describeRoute({
      operationId: 'updateCardsLabelsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsLabelsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/labels',
    describeRoute({
      operationId: 'addCardsLabelsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsLabelsByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/labels/:color',
    describeRoute({
      operationId: 'deleteCardsLabelsByIdCardByColor',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsLabelsByIdCardByColor()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', color: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list',
    describeRoute({
      operationId: 'getCardsListByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsListByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list/:field',
    describeRoute({
      operationId: 'getCardsListByIdCardByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsListByIdCardByField()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/markAssociatedNotificationsRead',
    describeRoute({
      operationId: 'addCardsMarkAssociatedNotificationsReadByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/members',
    describeRoute({
      operationId: 'getCardsMembersByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsMembersByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/membersVoted',
    describeRoute({
      operationId: 'getCardsMembersVotedByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsMembersVotedByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/membersVoted',
    describeRoute({
      operationId: 'addCardsMembersVotedByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsMembersVotedByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsMembersVotedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/membersVoted/:idMember',
    describeRoute({
      operationId: 'deleteCardsMembersVotedByIdCardByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsMembersVotedByIdCardByIdMember()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/name',
    describeRoute({
      operationId: 'updateCardsNameByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsNameByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/pos',
    describeRoute({
      operationId: 'updateCardsPosByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsPosByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers',
    describeRoute({
      operationId: 'getCardsStickersByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsStickersByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/stickers',
    describeRoute({
      operationId: 'addCardsStickersByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsStickersByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers/:idSticker',
    describeRoute({
      operationId: 'getCardsStickersByIdCardByIdSticker',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsStickersByIdCardByIdSticker()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idSticker: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/stickers/:idSticker',
    describeRoute({
      operationId: 'updateCardsStickersByIdCardByIdSticker',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsStickersByIdCardByIdSticker()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idSticker: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/stickers/:idSticker',
    describeRoute({
      operationId: 'deleteCardsStickersByIdCardByIdSticker',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteCardsStickersByIdCardByIdSticker()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', idSticker: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/subscribed',
    describeRoute({
      operationId: 'updateCardsSubscribedByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsSubscribedByIdCard()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', CardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/:field',
    describeRoute({
      operationId: 'getCardsByIdCardByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getCardsByIdCardByField()',
      tags: ['card'],
    }),
    validator('param', type({ idCard: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
