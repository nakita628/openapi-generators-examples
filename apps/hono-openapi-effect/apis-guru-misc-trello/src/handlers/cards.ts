import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          action_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          membersVoted: Schema.optionalKey(Schema.String),
          memberVoted_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checkItemState_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name, desc, descData, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          list: Schema.optionalKey(Schema.String),
          list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          stickers: Schema.optionalKey(Schema.String),
          sticker_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
              ),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('commentCard and updateCard:idList')),
          ),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ActionsCommentsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idAction: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsActionsCommentsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idAction: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          filter: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsAttachmentsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idCard: Schema.String, idAttachment: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idCard: Schema.String, idAttachment: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklistCurrent: Schema.String,
          idCheckItem: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsChecklistIdChecklistCurrentCheckItemSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idCard: Schema.String, idChecklist: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsChecklistCheckItemSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsChecklistCheckItemNameSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsChecklistCheckItemPosSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: Schema.String,
          idChecklist: Schema.String,
          idCheckItem: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsChecklistCheckItemStateSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          checkItems: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          checkItem_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
          ),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsChecklistsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idCard: Schema.String, idChecklist: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsClosedSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsDescSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsDueSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsIdAttachmentCoverSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsIdBoardSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsIdLabelsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idLabel: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsIdListSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsIdMembersSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsIdMembersSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsLabelsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsLabelsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, color: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsMembersVotedSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsNameSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsPosSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsStickersSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idSticker: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idSticker: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsStickersSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, idSticker: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CardsSubscribedSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
