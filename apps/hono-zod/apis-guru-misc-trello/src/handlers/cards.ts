import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        membersVoted: z.string().exactOptional(),
        memberVoted_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checkItemState_fields: z.string().default('all').exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        list: z.string().exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        stickers: z.string().exactOptional(),
        sticker_fields: z.string().default('all').exactOptional(),
        fields: z
          .string()
          .default(
            'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/actions',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('commentCard and updateCard:idList').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        format: z.string().default('list').exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z.string().default('0').exactOptional(),
        idModels: z.string().exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/actions/comments',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', ActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/actions/:idAction/comments',
    sValidator('param', z.object({ idCard: z.string(), idAction: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsActionsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/actions/:idAction/comments',
    sValidator('param', z.object({ idCard: z.string(), idAction: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        filter: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/attachments',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsAttachmentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/attachments/:idAttachment',
    sValidator('param', z.object({ idCard: z.string(), idAttachment: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/attachments/:idAttachment',
    sValidator('param', z.object({ idCard: z.string(), idAttachment: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/board/:field',
    sValidator('param', z.object({ idCard: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checkItemStates',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklistCurrent/checkItem/:idCheckItem',
    sValidator(
      'param',
      z.object({ idCard: z.string(), idChecklistCurrent: z.string(), idCheckItem: z.string() }),
    ),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsChecklistIdChecklistCurrentCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem',
    sValidator('param', z.object({ idCard: z.string(), idChecklist: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsChecklistCheckItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem',
    sValidator(
      'param',
      z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
    ),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/convertToCard',
    sValidator(
      'param',
      z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
    ),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/name',
    sValidator(
      'param',
      z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
    ),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsChecklistCheckItemNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/pos',
    sValidator(
      'param',
      z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
    ),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsChecklistCheckItemPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/checklist/:idChecklist/checkItem/:idCheckItem/state',
    sValidator(
      'param',
      z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
    ),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsChecklistCheckItemStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/checklists',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/checklists',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/checklists/:idChecklist',
    sValidator('param', z.object({ idCard: z.string(), idChecklist: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/closed',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/desc',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/due',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsDueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idAttachmentCover',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsIdAttachmentCoverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idBoard',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idLabels',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsIdLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idLabels/:idLabel',
    sValidator('param', z.object({ idCard: z.string(), idLabel: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idList',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsIdListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/idMembers',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/idMembers',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsIdMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/idMembers/:idMember',
    sValidator('param', z.object({ idCard: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/labels',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/labels',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/labels/:color',
    sValidator('param', z.object({ idCard: z.string(), color: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/list/:field',
    sValidator('param', z.object({ idCard: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/markAssociatedNotificationsRead',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/members',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/membersVoted',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/membersVoted',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsMembersVotedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/membersVoted/:idMember',
    sValidator('param', z.object({ idCard: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/name',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/pos',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/cards/:idCard/stickers',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', z.object({ idCard: z.string(), idSticker: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', z.object({ idCard: z.string(), idSticker: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cards/:idCard/stickers/:idSticker',
    sValidator('param', z.object({ idCard: z.string(), idSticker: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/cards/:idCard/subscribed',
    sValidator('param', z.object({ idCard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', CardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:idCard/:field',
    sValidator('param', z.object({ idCard: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
