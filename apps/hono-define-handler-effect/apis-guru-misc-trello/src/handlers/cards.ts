import { Hono } from 'hono'
import {
  postCardsHandler,
  getCardsIdCardHandler,
  putCardsIdCardHandler,
  deleteCardsIdCardHandler,
  getCardsIdCardActionsHandler,
  postCardsIdCardActionsCommentsHandler,
  putCardsIdCardActionsIdActionCommentsHandler,
  deleteCardsIdCardActionsIdActionCommentsHandler,
  getCardsIdCardAttachmentsHandler,
  postCardsIdCardAttachmentsHandler,
  getCardsIdCardAttachmentsIdAttachmentHandler,
  deleteCardsIdCardAttachmentsIdAttachmentHandler,
  getCardsIdCardBoardHandler,
  getCardsIdCardBoardFieldHandler,
  getCardsIdCardCheckItemStatesHandler,
  putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemHandler,
  postCardsIdCardChecklistIdChecklistCheckItemHandler,
  deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler,
  postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardHandler,
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameHandler,
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosHandler,
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateHandler,
  getCardsIdCardChecklistsHandler,
  postCardsIdCardChecklistsHandler,
  deleteCardsIdCardChecklistsIdChecklistHandler,
  putCardsIdCardClosedHandler,
  putCardsIdCardDescHandler,
  putCardsIdCardDueHandler,
  putCardsIdCardIdAttachmentCoverHandler,
  putCardsIdCardIdBoardHandler,
  postCardsIdCardIdLabelsHandler,
  deleteCardsIdCardIdLabelsIdLabelHandler,
  putCardsIdCardIdListHandler,
  putCardsIdCardIdMembersHandler,
  postCardsIdCardIdMembersHandler,
  deleteCardsIdCardIdMembersIdMemberHandler,
  putCardsIdCardLabelsHandler,
  postCardsIdCardLabelsHandler,
  deleteCardsIdCardLabelsColorHandler,
  getCardsIdCardListHandler,
  getCardsIdCardListFieldHandler,
  postCardsIdCardMarkAssociatedNotificationsReadHandler,
  getCardsIdCardMembersHandler,
  getCardsIdCardMembersVotedHandler,
  postCardsIdCardMembersVotedHandler,
  deleteCardsIdCardMembersVotedIdMemberHandler,
  putCardsIdCardNameHandler,
  putCardsIdCardPosHandler,
  getCardsIdCardStickersHandler,
  postCardsIdCardStickersHandler,
  getCardsIdCardStickersIdStickerHandler,
  putCardsIdCardStickersIdStickerHandler,
  deleteCardsIdCardStickersIdStickerHandler,
  putCardsIdCardSubscribedHandler,
  getCardsIdCardFieldHandler,
} from '../routes'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    postCardsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard',
    getCardsIdCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard',
    putCardsIdCardHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard',
    deleteCardsIdCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/actions',
    getCardsIdCardActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/actions/comments',
    postCardsIdCardActionsCommentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/actions/:idAction/comments',
    putCardsIdCardActionsIdActionCommentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/actions/:idAction/comments',
    deleteCardsIdCardActionsIdActionCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/attachments',
    getCardsIdCardAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/attachments',
    postCardsIdCardAttachmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/attachments/:idAttachment',
    getCardsIdCardAttachmentsIdAttachmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/attachments/:idAttachment',
    deleteCardsIdCardAttachmentsIdAttachmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/board',
    getCardsIdCardBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/board/:field',
    getCardsIdCardBoardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/checkItemStates',
    getCardsIdCardCheckItemStatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem',
    putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem',
    postCardsIdCardChecklistIdChecklistCheckItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/convertToCard',
    postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/name',
    putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/pos',
    putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/state',
    putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/cards/:idCard/checklists',
    getCardsIdCardChecklistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/checklists',
    postCardsIdCardChecklistsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/checklists/:idChecklist',
    deleteCardsIdCardChecklistsIdChecklistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/closed',
    putCardsIdCardClosedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/desc',
    putCardsIdCardDescHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/due',
    putCardsIdCardDueHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/idAttachmentCover',
    putCardsIdCardIdAttachmentCoverHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/idBoard',
    putCardsIdCardIdBoardHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/idLabels',
    postCardsIdCardIdLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/idLabels/:idLabel',
    deleteCardsIdCardIdLabelsIdLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/idList',
    putCardsIdCardIdListHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/idMembers',
    putCardsIdCardIdMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/idMembers',
    postCardsIdCardIdMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/idMembers/:idMember',
    deleteCardsIdCardIdMembersIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/labels',
    putCardsIdCardLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/labels',
    postCardsIdCardLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/labels/:color',
    deleteCardsIdCardLabelsColorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/list',
    getCardsIdCardListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/list/:field',
    getCardsIdCardListFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/markAssociatedNotificationsRead',
    postCardsIdCardMarkAssociatedNotificationsReadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/members',
    getCardsIdCardMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/membersVoted',
    getCardsIdCardMembersVotedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/membersVoted',
    postCardsIdCardMembersVotedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/membersVoted/:idMember',
    deleteCardsIdCardMembersVotedIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/name',
    putCardsIdCardNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/pos',
    putCardsIdCardPosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/stickers',
    getCardsIdCardStickersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:idCard/stickers',
    postCardsIdCardStickersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/stickers/:idSticker',
    getCardsIdCardStickersIdStickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/stickers/:idSticker',
    putCardsIdCardStickersIdStickerHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:idCard/stickers/:idSticker',
    deleteCardsIdCardStickersIdStickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/subscribed',
    putCardsIdCardSubscribedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:idCard/:field',
    getCardsIdCardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
