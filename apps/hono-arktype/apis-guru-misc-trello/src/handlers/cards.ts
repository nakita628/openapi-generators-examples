import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard',
    sValidator('param', type({ idCard: 'string' })),
    sValidator(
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
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/actions',
    sValidator('param', type({ idCard: 'string' })),
    sValidator(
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
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/actions/:idAction/comments',
    sValidator('param', type({ idCard: 'string', idAction: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/actions/:idAction/comments',
    sValidator('param', type({ idCard: 'string', idAction: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments',
    sValidator('param', type({ idCard: 'string' })),
    sValidator(
      'query',
      type({ 'fields?': 'string', 'filter?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/attachments',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsAttachmentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments/:idAttachment',
    sValidator('param', type({ idCard: 'string', idAttachment: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/attachments/:idAttachment',
    sValidator('param', type({ idCard: 'string', idAttachment: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board/:field',
    sValidator('param', type({ idCard: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checkItemStates',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem',
    sValidator(
      'param',
      type({ idCard: 'string', idChecklistCurrent: 'string', idCheckItem: 'string' }),
    ),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsChecklistIdChecklistCurrentCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem',
    sValidator('param', type({ idCard: 'string', idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsChecklistCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    sValidator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/convertToCard',
    sValidator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/name',
    sValidator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsChecklistCheckItemNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/pos',
    sValidator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsChecklistCheckItemPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/state',
    sValidator('param', type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsChecklistCheckItemStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checklists',
    sValidator('param', type({ idCard: 'string' })),
    sValidator(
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
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklists/:idChecklist',
    sValidator('param', type({ idCard: 'string', idChecklist: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/closed',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/desc',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/due',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsDueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idAttachmentCover',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsIdAttachmentCoverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idBoard',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idLabels',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsIdLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idLabels/:idLabel',
    sValidator('param', type({ idCard: 'string', idLabel: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idList',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsIdListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idMembers',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idMembers',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idMembers/:idMember',
    sValidator('param', type({ idCard: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/labels',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/labels',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/labels/:color',
    sValidator('param', type({ idCard: 'string', color: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list/:field',
    sValidator('param', type({ idCard: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/markAssociatedNotificationsRead',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/members',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/membersVoted',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/membersVoted',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsMembersVotedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/membersVoted/:idMember',
    sValidator('param', type({ idCard: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/name',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/pos',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/stickers',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', type({ idCard: 'string', idSticker: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', type({ idCard: 'string', idSticker: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', type({ idCard: 'string', idSticker: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/subscribed',
    sValidator('param', type({ idCard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', CardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/:field',
    sValidator('param', type({ idCard: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
