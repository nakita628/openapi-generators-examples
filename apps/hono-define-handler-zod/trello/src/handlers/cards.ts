import { Hono } from 'hono'
import {
  postCardsHandler,
  getCardsIdHandler,
  putCardsIdHandler,
  deleteCardsIdHandler,
  getCardsIdFieldHandler,
  getCardsIdActionsHandler,
  getCardsIdAttachmentsHandler,
  postCardsIdAttachmentsHandler,
  getCardsIdAttachmentsIdAttachmentHandler,
  deleteCardsIdAttachmentsIdAttachmentHandler,
  getCardsIdBoardHandler,
  getCardsIdCheckItemStatesHandler,
  getCardsIdChecklistsHandler,
  postCardsIdChecklistsHandler,
  getCardsIdCheckItemIdCheckItemHandler,
  putCardsIdCheckItemIdCheckItemHandler,
  deleteCardsIdCheckItemIdCheckItemHandler,
  getCardsIdListHandler,
  getCardsIdMembersHandler,
  getCardsIdMembersVotedHandler,
  postCardsIdMembersVotedHandler,
  getCardsIdPluginDataHandler,
  getCardsIdStickersHandler,
  postCardsIdStickersHandler,
  getCardsIdStickersIdStickerHandler,
  putCardsIdStickersIdStickerHandler,
  deleteCardsIdStickersIdStickerHandler,
  putCardsIdActionsIdActionCommentsHandler,
  deleteCardsIdActionsIdActionCommentsHandler,
  putCardsIdCardCustomFieldIdCustomFieldItemHandler,
  putCardsIdCardCustomFieldsHandler,
  getCardsIdCustomFieldItemsHandler,
  postCardsIdActionsCommentsHandler,
  postCardsIdIdLabelsHandler,
  postCardsIdIdMembersHandler,
  postCardsIdLabelsHandler,
  postCardsIdMarkAssociatedNotificationsReadHandler,
  deleteCardsIdIdLabelsIdLabelHandler,
  deleteCardsIdIdMembersIdMemberHandler,
  deleteCardsIdMembersVotedIdMemberHandler,
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler,
  deleteCardsIdChecklistsIdChecklistHandler,
} from '../routes'

export const cardsHandler = new Hono()
  .post(
    '/cards',
    postCardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id',
    getCardsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:id',
    putCardsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id',
    deleteCardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/:field',
    getCardsIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/actions',
    getCardsIdActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/attachments',
    getCardsIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/attachments',
    postCardsIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/attachments/:idAttachment',
    getCardsIdAttachmentsIdAttachmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id/attachments/:idAttachment',
    deleteCardsIdAttachmentsIdAttachmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/board',
    getCardsIdBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/checkItemStates',
    getCardsIdCheckItemStatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/checklists',
    getCardsIdChecklistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/checklists',
    postCardsIdChecklistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/checkItem/:idCheckItem',
    getCardsIdCheckItemIdCheckItemHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:id/checkItem/:idCheckItem',
    putCardsIdCheckItemIdCheckItemHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id/checkItem/:idCheckItem',
    deleteCardsIdCheckItemIdCheckItemHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/list',
    getCardsIdListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/members',
    getCardsIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/membersVoted',
    getCardsIdMembersVotedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/membersVoted',
    postCardsIdMembersVotedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/pluginData',
    getCardsIdPluginDataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/stickers',
    getCardsIdStickersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/stickers',
    postCardsIdStickersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/stickers/:idSticker',
    getCardsIdStickersIdStickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:id/stickers/:idSticker',
    putCardsIdStickersIdStickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id/stickers/:idSticker',
    deleteCardsIdStickersIdStickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:id/actions/:idAction/comments',
    putCardsIdActionsIdActionCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id/actions/:idAction/comments',
    deleteCardsIdActionsIdActionCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/customField/:idCustomField/item',
    putCardsIdCardCustomFieldIdCustomFieldItemHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/customFields',
    putCardsIdCardCustomFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cards/:id/customFieldItems',
    getCardsIdCustomFieldItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/actions/comments',
    postCardsIdActionsCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/idLabels',
    postCardsIdIdLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/idMembers',
    postCardsIdIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/labels',
    postCardsIdLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cards/:id/markAssociatedNotificationsRead',
    postCardsIdMarkAssociatedNotificationsReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id/idLabels/:idLabel',
    deleteCardsIdIdLabelsIdLabelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id/idMembers/:idMember',
    deleteCardsIdIdMembersIdMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cards/:id/membersVoted/:idMember',
    deleteCardsIdMembersVotedIdMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/cards/:id/checklists/:idChecklist',
    deleteCardsIdChecklistsIdChecklistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
