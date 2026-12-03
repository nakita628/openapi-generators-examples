import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  BoardSchema,
  CardSchema,
  CardAgingSchema,
  ChecklistSchema,
  ColorSchema,
  ImageDescriptorSchema,
  LabelSchema,
  LimitsSchema,
  LimitsObjectSchema,
  MemberSchema,
  MemberPrefsSchema,
  OrganizationSchema,
  OrganizationPrefsSchema,
  PrefsSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../../components/schemas'
import { ActionsModel } from './model'

export const actions = new Elysia()
  .model({
    Action: ActionSchema,
    Board: BoardSchema,
    Card: CardSchema,
    CardAging: CardAgingSchema,
    Checklist: ChecklistSchema,
    Color: ColorSchema,
    ImageDescriptor: ImageDescriptorSchema,
    Label: LabelSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    Member: MemberSchema,
    MemberPrefs: MemberPrefsSchema,
    Organization: OrganizationSchema,
    OrganizationPrefs: OrganizationPrefsSchema,
    Prefs: PrefsSchema,
    TrelloID: TrelloIDSchema,
    TrelloList: TrelloListSchema,
  })
  .get('/actions/:idAction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdParams,
    query: ActionsModel.getActionsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get an Action',
      description:
        'Get an Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
    },
  })
  .put('/actions/:idAction', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.putActionsIdParams,
    query: ActionsModel.putActionsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update an Action',
      description:
        'Update a specific Action. Only comment actions can be updated. Used to edit the content of a comment.\n',
      operationId: 'put-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/actions/:idAction', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.deleteActionsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete an Action',
      description: 'Delete a specific action. Only comment actions can be deleted.\n',
      operationId: 'delete-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .get('/actions/:idAction/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdFieldParams,
    response: { 200: 'Action' },
    detail: {
      tags: [],
      summary: 'Get a specific field on an Action',
      description:
        'Get a specific property of an action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-field',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
    },
  })
  .get('/actions/:idAction/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdBoardParams,
    query: ActionsModel.getActionsIdBoardQuery,
    response: { 200: 'Board' },
    detail: {
      tags: [],
      summary: 'Get the Board for an Action',
      description: 'Get the Board for an Action',
      operationId: 'get-actions-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/actions/:idAction/card', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdCardParams,
    query: ActionsModel.getActionsIdCardQuery,
    response: { 200: 'Card' },
    detail: {
      tags: [],
      summary: 'Get the Card for an Action',
      description: 'Get the card for an action',
      operationId: 'get-actions-id-card',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/actions/:idAction/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdListParams,
    query: ActionsModel.getActionsIdListQuery,
    response: { 200: 'TrelloList' },
    detail: {
      tags: [],
      summary: 'Get the List for an Action',
      description: 'Get the List for an Action',
      operationId: 'get-actions-id-list',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/actions/:idAction/member', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdMemberParams,
    query: ActionsModel.getActionsIdMemberQuery,
    response: { 200: 'Member' },
    detail: {
      tags: [],
      summary: 'Get the Member of an Action',
      description:
        'Gets the member of an action (not the creator)\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-member',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
    },
  })
  .get('/actions/:idAction/memberCreator', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdMembercreatorParams,
    query: ActionsModel.getActionsIdMembercreatorQuery,
    response: { 200: 'Member' },
    detail: {
      tags: [],
      summary: 'Get the Member Creator of an Action',
      description:
        'Get the Member who created the Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-membercreator',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
    },
  })
  .get('/actions/:idAction/organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdOrganizationParams,
    query: ActionsModel.getActionsIdOrganizationQuery,
    response: { 200: 'Organization' },
    detail: {
      tags: [],
      summary: 'Get the Organization of an Action',
      description: 'Get the Organization of an Action',
      operationId: 'get-actions-id-organization',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .put('/actions/:idAction/text', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.putActionsIdTextParams,
    query: ActionsModel.putActionsIdTextQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a Comment Action',
      description: 'Update a comment action\n',
      operationId: 'put-actions-id-text',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .get('/actions/:idAction/reactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdactionReactionsParams,
    query: ActionsModel.getActionsIdactionReactionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Get Action's Reactions",
      description: 'List reactions for an action',
      operationId: 'get-actions-idaction-reactions',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/actions/:idAction/reactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.postActionsIdactionReactionsParams,
    body: ActionsModel.postActionsIdactionReactionsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create Reaction for Action',
      description: 'Adds a new reaction to an action\n',
      operationId: 'post-actions-idaction-reactions',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .get('/actions/:idAction/reactions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdactionReactionsIdParams,
    query: ActionsModel.getActionsIdactionReactionsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Get Action's Reaction",
      description: 'Get information for a reaction',
      operationId: 'get-actions-idaction-reactions-id',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .delete('/actions/:idAction/reactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.deleteActionsIdactionReactionsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Delete Action's Reaction",
      description: 'Deletes a reaction\n',
      operationId: 'delete-actions-idaction-reactions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .get('/actions/:idAction/reactionsSummary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.getActionsIdactionReactionsummaryParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "List Action's summary of Reactions",
      description: 'List a summary of all reactions for an action',
      operationId: 'get-actions-idaction-reactionsummary',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
