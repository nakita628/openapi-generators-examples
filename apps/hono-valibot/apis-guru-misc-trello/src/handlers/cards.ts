import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        membersVoted: v.optional(v.string()),
        memberVoted_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checkItemState_fields: v.optional(v.string(), 'all'),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url and prefs',
        ),
        list: v.optional(v.string()),
        list_fields: v.optional(v.string(), 'all'),
        stickers: v.optional(v.string()),
        sticker_fields: v.optional(v.string(), 'all'),
        fields: v.optional(
          v.string(),
          'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
        ),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/actions',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'commentCard and updateCard:idList'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        format: v.optional(v.string(), 'list'),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        idModels: v.optional(v.string()),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/actions/comments',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', ActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/actions/:idAction/comments',
    sValidator('param', v.object({ idCard: v.string(), idAction: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/actions/:idAction/comments',
    sValidator('param', v.object({ idCard: v.string(), idAction: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/attachments',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsAttachmentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments/:idAttachment',
    sValidator('param', v.object({ idCard: v.string(), idAttachment: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/attachments/:idAttachment',
    sValidator('param', v.object({ idCard: v.string(), idAttachment: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board/:field',
    sValidator('param', v.object({ idCard: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checkItemStates',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem',
    sValidator(
      'param',
      v.object({ idCard: v.string(), idChecklistCurrent: v.string(), idCheckItem: v.string() }),
    ),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsChecklistIdChecklistCurrentCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem',
    sValidator('param', v.object({ idCard: v.string(), idChecklist: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsChecklistCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    sValidator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/convertToCard',
    sValidator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/name',
    sValidator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsChecklistCheckItemNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/pos',
    sValidator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsChecklistCheckItemPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/state',
    sValidator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsChecklistCheckItemStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checklists',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        checkItems: v.optional(v.string(), 'all'),
        checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklists',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklists/:idChecklist',
    sValidator('param', v.object({ idCard: v.string(), idChecklist: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/closed',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/desc',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/due',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsDueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idAttachmentCover',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsIdAttachmentCoverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idBoard',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idLabels',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsIdLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idLabels/:idLabel',
    sValidator('param', v.object({ idCard: v.string(), idLabel: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idList',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsIdListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idMembers',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idMembers',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idMembers/:idMember',
    sValidator('param', v.object({ idCard: v.string(), idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/labels',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/labels',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/labels/:color',
    sValidator('param', v.object({ idCard: v.string(), color: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list/:field',
    sValidator('param', v.object({ idCard: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/markAssociatedNotificationsRead',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/members',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/membersVoted',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/membersVoted',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsMembersVotedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/membersVoted/:idMember',
    sValidator('param', v.object({ idCard: v.string(), idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/name',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/pos',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/stickers',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', v.object({ idCard: v.string(), idSticker: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', v.object({ idCard: v.string(), idSticker: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', v.object({ idCard: v.string(), idSticker: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/subscribed',
    sValidator('param', v.object({ idCard: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', CardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/:field',
    sValidator('param', v.object({ idCard: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
