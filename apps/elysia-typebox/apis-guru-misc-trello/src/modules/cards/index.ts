import { Elysia, t } from 'elysia'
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
} from '../../components/schemas'
import { CardsModel } from './model'

export const cards = new Elysia()
  .model({
    ActionsComments: ActionsCommentsSchema,
    Cards: CardsSchema,
    CardsActionsComments: CardsActionsCommentsSchema,
    CardsAttachments: CardsAttachmentsSchema,
    CardsChecklistCheckItem: CardsChecklistCheckItemSchema,
    CardsChecklistCheckItemName: CardsChecklistCheckItemNameSchema,
    CardsChecklistCheckItemPos: CardsChecklistCheckItemPosSchema,
    CardsChecklistCheckItemState: CardsChecklistCheckItemStateSchema,
    CardsChecklistIdChecklistCurrentCheckItem: CardsChecklistIdChecklistCurrentCheckItemSchema,
    CardsChecklists: CardsChecklistsSchema,
    CardsClosed: CardsClosedSchema,
    CardsDesc: CardsDescSchema,
    CardsDue: CardsDueSchema,
    CardsIdAttachmentCover: CardsIdAttachmentCoverSchema,
    CardsIdBoard: CardsIdBoardSchema,
    CardsIdLabels: CardsIdLabelsSchema,
    CardsIdList: CardsIdListSchema,
    CardsIdMembers: CardsIdMembersSchema,
    CardsLabels: CardsLabelsSchema,
    CardsMembersVoted: CardsMembersVotedSchema,
    CardsName: CardsNameSchema,
    CardsPos: CardsPosSchema,
    CardsStickers: CardsStickersSchema,
    CardsSubscribed: CardsSubscribedSchema,
  })
  .post('/cards', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CardsModel.addCardsQuery,
    body: 'Cards',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCards()',
      operationId: 'addCards',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsByIdCardParams,
    query: CardsModel.getCardsByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsByIdCard()',
      operationId: 'getCardsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsByIdCardParams,
    query: CardsModel.updateCardsByIdCardQuery,
    body: 'Cards',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsByIdCard()',
      operationId: 'updateCardsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsByIdCardParams,
    query: CardsModel.deleteCardsByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsByIdCard()',
      operationId: 'deleteCardsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsActionsByIdCardParams,
    query: CardsModel.getCardsActionsByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsActionsByIdCard()',
      operationId: 'getCardsActionsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/actions/comments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsActionsCommentsByIdCardParams,
    query: CardsModel.addCardsActionsCommentsByIdCardQuery,
    body: 'ActionsComments',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsActionsCommentsByIdCard()',
      operationId: 'addCardsActionsCommentsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/actions/:idAction/comments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsActionsCommentsByIdCardByIdActionParams,
    query: CardsModel.updateCardsActionsCommentsByIdCardByIdActionQuery,
    body: 'CardsActionsComments',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsActionsCommentsByIdCardByIdAction()',
      description: 'This can only be done by the original author of the comment.',
      operationId: 'updateCardsActionsCommentsByIdCardByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/actions/:idAction/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsActionsCommentsByIdCardByIdActionParams,
    query: CardsModel.deleteCardsActionsCommentsByIdCardByIdActionQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsActionsCommentsByIdCardByIdAction()',
      description:
        'This can only be done by the original author of the comment, or someone with higher permissions than the original author.',
      operationId: 'deleteCardsActionsCommentsByIdCardByIdAction',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsAttachmentsByIdCardParams,
    query: CardsModel.getCardsAttachmentsByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsAttachmentsByIdCard()',
      operationId: 'getCardsAttachmentsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/attachments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsAttachmentsByIdCardParams,
    query: CardsModel.addCardsAttachmentsByIdCardQuery,
    body: 'CardsAttachments',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsAttachmentsByIdCard()',
      operationId: 'addCardsAttachmentsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/attachments/:idAttachment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsAttachmentsByIdCardByIdAttachmentParams,
    query: CardsModel.getCardsAttachmentsByIdCardByIdAttachmentQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsAttachmentsByIdCardByIdAttachment()',
      operationId: 'getCardsAttachmentsByIdCardByIdAttachment',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/attachments/:idAttachment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsAttachmentsByIdCardByIdAttachmentParams,
    query: CardsModel.deleteCardsAttachmentsByIdCardByIdAttachmentQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsAttachmentsByIdCardByIdAttachment()',
      operationId: 'deleteCardsAttachmentsByIdCardByIdAttachment',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsBoardByIdCardParams,
    query: CardsModel.getCardsBoardByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsBoardByIdCard()',
      operationId: 'getCardsBoardByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/board/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsBoardByIdCardByFieldParams,
    query: CardsModel.getCardsBoardByIdCardByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsBoardByIdCardByField()',
      operationId: 'getCardsBoardByIdCardByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/checkItemStates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsCheckItemStatesByIdCardParams,
    query: CardsModel.getCardsCheckItemStatesByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsCheckItemStatesByIdCard()',
      operationId: 'getCardsCheckItemStatesByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        CardsModel.updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItemParams,
      query: CardsModel.updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItemQuery,
      body: 'CardsChecklistIdChecklistCurrentCheckItem',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['card'],
        summary: 'updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItem()',
        operationId: 'updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItem',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .post('/cards/:idCard/checklist/:idChecklistCurrent/checkItem', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsChecklistCheckItemByIdCardByIdChecklistParams,
    query: CardsModel.addCardsChecklistCheckItemByIdCardByIdChecklistQuery,
    body: 'CardsChecklistCheckItem',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsChecklistCheckItemByIdCardByIdChecklist()',
      operationId: 'addCardsChecklistCheckItemByIdCardByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CardsModel.deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItemParams,
      query: CardsModel.deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItemQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['card'],
        summary: 'deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItem()',
        operationId: 'deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItem',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem/convertToCard',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        CardsModel.addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItemParams,
      query:
        CardsModel.addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItemQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['card'],
        summary: 'addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItem()',
        operationId: 'addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItem',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem/name',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CardsModel.updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItemParams,
      query: CardsModel.updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItemQuery,
      body: 'CardsChecklistCheckItemName',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['card'],
        summary: 'updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItem()',
        operationId: 'updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItem',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem/pos',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CardsModel.updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItemParams,
      query: CardsModel.updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItemQuery,
      body: 'CardsChecklistCheckItemPos',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['card'],
        summary: 'updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItem()',
        operationId: 'updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItem',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem/state',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CardsModel.updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItemParams,
      query: CardsModel.updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItemQuery,
      body: 'CardsChecklistCheckItemState',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['card'],
        summary: 'updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItem()',
        operationId: 'updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItem',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .get('/cards/:idCard/checklists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsChecklistsByIdCardParams,
    query: CardsModel.getCardsChecklistsByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsChecklistsByIdCard()',
      operationId: 'getCardsChecklistsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/checklists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsChecklistsByIdCardParams,
    query: CardsModel.addCardsChecklistsByIdCardQuery,
    body: 'CardsChecklists',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsChecklistsByIdCard()',
      operationId: 'addCardsChecklistsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/checklists/:idChecklist', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsChecklistsByIdCardByIdChecklistParams,
    query: CardsModel.deleteCardsChecklistsByIdCardByIdChecklistQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsChecklistsByIdCardByIdChecklist()',
      operationId: 'deleteCardsChecklistsByIdCardByIdChecklist',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/closed', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsClosedByIdCardParams,
    query: CardsModel.updateCardsClosedByIdCardQuery,
    body: 'CardsClosed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsClosedByIdCard()',
      operationId: 'updateCardsClosedByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/desc', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsDescByIdCardParams,
    query: CardsModel.updateCardsDescByIdCardQuery,
    body: 'CardsDesc',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsDescByIdCard()',
      operationId: 'updateCardsDescByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/due', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsDueByIdCardParams,
    query: CardsModel.updateCardsDueByIdCardQuery,
    body: 'CardsDue',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsDueByIdCard()',
      operationId: 'updateCardsDueByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/idAttachmentCover', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsIdAttachmentCoverByIdCardParams,
    query: CardsModel.updateCardsIdAttachmentCoverByIdCardQuery,
    body: 'CardsIdAttachmentCover',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsIdAttachmentCoverByIdCard()',
      operationId: 'updateCardsIdAttachmentCoverByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/idBoard', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsIdBoardByIdCardParams,
    query: CardsModel.updateCardsIdBoardByIdCardQuery,
    body: 'CardsIdBoard',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsIdBoardByIdCard()',
      operationId: 'updateCardsIdBoardByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/idLabels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsIdLabelsByIdCardParams,
    query: CardsModel.addCardsIdLabelsByIdCardQuery,
    body: 'CardsIdLabels',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsIdLabelsByIdCard()',
      operationId: 'addCardsIdLabelsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/idLabels/:idLabel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdLabelsByIdCardByIdLabelParams,
    query: CardsModel.deleteCardsIdLabelsByIdCardByIdLabelQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsIdLabelsByIdCardByIdLabel()',
      operationId: 'deleteCardsIdLabelsByIdCardByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/idList', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsIdListByIdCardParams,
    query: CardsModel.updateCardsIdListByIdCardQuery,
    body: 'CardsIdList',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsIdListByIdCard()',
      operationId: 'updateCardsIdListByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/idMembers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsIdMembersByIdCardParams,
    query: CardsModel.updateCardsIdMembersByIdCardQuery,
    body: 'CardsIdMembers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsIdMembersByIdCard()',
      operationId: 'updateCardsIdMembersByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/idMembers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsIdMembersByIdCardParams,
    query: CardsModel.addCardsIdMembersByIdCardQuery,
    body: 'CardsIdMembers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsIdMembersByIdCard()',
      operationId: 'addCardsIdMembersByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/idMembers/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsIdMembersByIdCardByIdMemberParams,
    query: CardsModel.deleteCardsIdMembersByIdCardByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsIdMembersByIdCardByIdMember()',
      operationId: 'deleteCardsIdMembersByIdCardByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/labels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsLabelsByIdCardParams,
    query: CardsModel.updateCardsLabelsByIdCardQuery,
    body: 'CardsLabels',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsLabelsByIdCard()',
      operationId: 'updateCardsLabelsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/labels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsLabelsByIdCardParams,
    query: CardsModel.addCardsLabelsByIdCardQuery,
    body: 'CardsLabels',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsLabelsByIdCard()',
      operationId: 'addCardsLabelsByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/labels/:color', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsLabelsByIdCardByColorParams,
    query: CardsModel.deleteCardsLabelsByIdCardByColorQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsLabelsByIdCardByColor()',
      operationId: 'deleteCardsLabelsByIdCardByColor',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsListByIdCardParams,
    query: CardsModel.getCardsListByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsListByIdCard()',
      operationId: 'getCardsListByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/list/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsListByIdCardByFieldParams,
    query: CardsModel.getCardsListByIdCardByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsListByIdCardByField()',
      operationId: 'getCardsListByIdCardByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/markAssociatedNotificationsRead', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsMarkAssociatedNotificationsReadByIdCardParams,
    query: CardsModel.addCardsMarkAssociatedNotificationsReadByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
      operationId: 'addCardsMarkAssociatedNotificationsReadByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsMembersByIdCardParams,
    query: CardsModel.getCardsMembersByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsMembersByIdCard()',
      operationId: 'getCardsMembersByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/membersVoted', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsMembersVotedByIdCardParams,
    query: CardsModel.getCardsMembersVotedByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsMembersVotedByIdCard()',
      operationId: 'getCardsMembersVotedByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/membersVoted', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsMembersVotedByIdCardParams,
    query: CardsModel.addCardsMembersVotedByIdCardQuery,
    body: 'CardsMembersVoted',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsMembersVotedByIdCard()',
      operationId: 'addCardsMembersVotedByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/membersVoted/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsMembersVotedByIdCardByIdMemberParams,
    query: CardsModel.deleteCardsMembersVotedByIdCardByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsMembersVotedByIdCardByIdMember()',
      operationId: 'deleteCardsMembersVotedByIdCardByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsNameByIdCardParams,
    query: CardsModel.updateCardsNameByIdCardQuery,
    body: 'CardsName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsNameByIdCard()',
      operationId: 'updateCardsNameByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/pos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsPosByIdCardParams,
    query: CardsModel.updateCardsPosByIdCardQuery,
    body: 'CardsPos',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsPosByIdCard()',
      operationId: 'updateCardsPosByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/stickers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsStickersByIdCardParams,
    query: CardsModel.getCardsStickersByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsStickersByIdCard()',
      operationId: 'getCardsStickersByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/cards/:idCard/stickers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.addCardsStickersByIdCardParams,
    query: CardsModel.addCardsStickersByIdCardQuery,
    body: 'CardsStickers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'addCardsStickersByIdCard()',
      operationId: 'addCardsStickersByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/stickers/:idSticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsStickersByIdCardByIdStickerParams,
    query: CardsModel.getCardsStickersByIdCardByIdStickerQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsStickersByIdCardByIdSticker()',
      operationId: 'getCardsStickersByIdCardByIdSticker',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/stickers/:idSticker', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsStickersByIdCardByIdStickerParams,
    query: CardsModel.updateCardsStickersByIdCardByIdStickerQuery,
    body: 'CardsStickers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsStickersByIdCardByIdSticker()',
      operationId: 'updateCardsStickersByIdCardByIdSticker',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/cards/:idCard/stickers/:idSticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardsStickersByIdCardByIdStickerParams,
    query: CardsModel.deleteCardsStickersByIdCardByIdStickerQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'deleteCardsStickersByIdCardByIdSticker()',
      operationId: 'deleteCardsStickersByIdCardByIdSticker',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/cards/:idCard/subscribed', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardsSubscribedByIdCardParams,
    query: CardsModel.updateCardsSubscribedByIdCardQuery,
    body: 'CardsSubscribed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'updateCardsSubscribedByIdCard()',
      operationId: 'updateCardsSubscribedByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/cards/:idCard/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardsByIdCardByFieldParams,
    query: CardsModel.getCardsByIdCardByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['card'],
      summary: 'getCardsByIdCardByField()',
      operationId: 'getCardsByIdCardByField',
    },
  })
