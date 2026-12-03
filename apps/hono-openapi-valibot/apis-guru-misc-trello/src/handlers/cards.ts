import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
    describeRoute({
      operationId: 'addCards',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCards()',
      tags: ['card'],
    }),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'updateCardsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateCardsByIdCard()',
      tags: ['card'],
    }),
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'addCardsActionsCommentsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsActionsCommentsByIdCard()',
      tags: ['card'],
    }),
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idAction: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idAction: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'addCardsAttachmentsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsAttachmentsByIdCard()',
      tags: ['card'],
    }),
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idAttachment: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idCard: v.string(), idAttachment: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idCard: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
      v.object({ idCard: v.string(), idChecklistCurrent: v.string(), idCheckItem: v.string() }),
    ),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator(
      'param',
      v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    ),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'addCardsChecklistsByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsChecklistsByIdCard()',
      tags: ['card'],
    }),
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idChecklist: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idLabel: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), color: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idCard: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'getCardsMembersVotedByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getCardsMembersVotedByIdCard()',
      tags: ['card'],
    }),
    validator('param', v.object({ idCard: v.string() })),
    validator(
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
    describeRoute({
      operationId: 'addCardsMembersVotedByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addCardsMembersVotedByIdCard()',
      tags: ['card'],
    }),
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idSticker: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idCard: v.string(), idSticker: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), idSticker: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idCard: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
