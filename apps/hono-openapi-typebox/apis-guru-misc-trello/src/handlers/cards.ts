import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          actions_entities: Type.Optional(Type.String()),
          actions_display: Type.Optional(Type.String()),
          actions_limit: Type.Optional(Type.String({ default: '50' })),
          action_fields: Type.Optional(Type.String({ default: 'all' })),
          action_memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          attachments: Type.Optional(Type.String()),
          attachment_fields: Type.Optional(Type.String({ default: 'all' })),
          members: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          membersVoted: Type.Optional(Type.String()),
          memberVoted_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          checkItemStates: Type.Optional(Type.String()),
          checkItemState_fields: Type.Optional(Type.String({ default: 'all' })),
          checklists: Type.Optional(Type.String({ default: 'none' })),
          checklist_fields: Type.Optional(Type.String({ default: 'all' })),
          board: Type.Optional(Type.String()),
          board_fields: Type.Optional(
            Type.String({
              default: 'name, desc, descData, closed, idOrganization, pinned, url and prefs',
            }),
          ),
          list: Type.Optional(Type.String()),
          list_fields: Type.Optional(Type.String({ default: 'all' })),
          stickers: Type.Optional(Type.String()),
          sticker_fields: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(
            Type.String({
              default:
                'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
            }),
          ),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entities: Type.Optional(Type.String()),
          display: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String({ default: 'commentCard and updateCard:idList' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          limit: Type.Optional(Type.String({ default: '50' })),
          format: Type.Optional(Type.String({ default: 'list' })),
          since: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          page: Type.Optional(Type.String({ default: '0' })),
          idModels: Type.Optional(Type.String()),
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          memberCreator: Type.Optional(Type.String()),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ActionsCommentsSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idAction: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsActionsCommentsSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idAction: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          filter: Type.Optional(Type.String()),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsAttachmentsSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idAttachment: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idAttachment: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({
          idCard: Type.String(),
          idChecklistCurrent: Type.String(),
          idCheckItem: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsChecklistIdChecklistCurrentCheckItemSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idChecklist: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsChecklistCheckItemSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          idCard: Type.String(),
          idChecklist: Type.String(),
          idCheckItem: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(
        Type.Object({
          idCard: Type.String(),
          idChecklist: Type.String(),
          idCheckItem: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(
        Type.Object({
          idCard: Type.String(),
          idChecklist: Type.String(),
          idCheckItem: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsChecklistCheckItemNameSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          idCard: Type.String(),
          idChecklist: Type.String(),
          idCheckItem: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsChecklistCheckItemPosSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          idCard: Type.String(),
          idChecklist: Type.String(),
          idCheckItem: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsChecklistCheckItemStateSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cards: Type.Optional(Type.String({ default: 'none' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          checkItems: Type.Optional(Type.String({ default: 'all' })),
          checkItem_fields: Type.Optional(
            Type.String({ default: 'name, nameData, pos and state' }),
          ),
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsChecklistsSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idChecklist: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsClosedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsDescSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsDueSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsIdAttachmentCoverSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsIdBoardSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsIdLabelsSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idLabel: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsIdListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsIdMembersSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsIdMembersSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsLabelsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsLabelsSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), color: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsMembersVotedSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsNameSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsPosSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsStickersSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idSticker: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idSticker: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsStickersSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), idSticker: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idCard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CardsSubscribedSchema)),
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
      toStandardSchemaV1(Type.Object({ idCard: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
