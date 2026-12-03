import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActionFieldsSchema,
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  CardSchema,
  CardFieldsSchema,
  TrelloIDSchema,
  ListFieldsSchema,
  TrelloListSchema,
  MemberFieldsSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
} from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions/:id',
    describeRoute({
      tags: [],
      summary: 'Get an Action',
      description:
        'Get an Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        display: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.string(), 'all'),
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        member_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
        memberCreator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id',
    describeRoute({
      tags: [],
      summary: 'Update an Action',
      description:
        'Update a specific Action. Only comment actions can be updated. Used to edit the content of a comment.\n',
      operationId: 'put-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ text: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:id',
    describeRoute({
      tags: [],
      summary: 'Delete an Action',
      description: 'Delete a specific action. Only comment actions can be deleted.\n',
      operationId: 'delete-actions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a specific field on an Action',
      description:
        'Get a specific property of an action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-field',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ActionSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema, field: ActionFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/board',
    describeRoute({
      tags: [],
      summary: 'Get the Board for an Action',
      description: 'Get the Board for an Action',
      operationId: 'get-actions-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.partial(v.object({ fields: BoardFieldsSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/card',
    describeRoute({
      tags: [],
      summary: 'Get the Card for an Action',
      description: 'Get the card for an action',
      operationId: 'get-actions-id-card',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CardSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(CardFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/list',
    describeRoute({
      tags: [],
      summary: 'Get the List for an Action',
      description: 'Get the List for an Action',
      operationId: 'get-actions-id-list',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TrelloListSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(ListFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/member',
    describeRoute({
      tags: [],
      summary: 'Get the Member of an Action',
      description:
        'Gets the member of an action (not the creator)\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-member',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/memberCreator',
    describeRoute({
      tags: [],
      summary: 'Get the Member Creator of an Action',
      description:
        'Get the Member who created the Action\n\n*Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.*\n',
      operationId: 'get-actions-id-membercreator',
      security: [{ OAuth2: ['read:board:trello', 'read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(MemberFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:id/organization',
    describeRoute({
      tags: [],
      summary: 'Get the Organization of an Action',
      description: 'Get the Organization of an Action',
      operationId: 'get-actions-id-organization',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:id/text',
    describeRoute({
      tags: [],
      summary: 'Update a Comment Action',
      description: 'Update a comment action\n',
      operationId: 'put-actions-id-text',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ value: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions',
    describeRoute({
      tags: [],
      summary: "Get Action's Reactions",
      description: 'List reactions for an action',
      operationId: 'get-actions-idaction-reactions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ idAction: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions/:idAction/reactions',
    describeRoute({
      tags: [],
      summary: 'Create Reaction for Action',
      description: 'Adds a new reaction to an action\n',
      operationId: 'post-actions-idaction-reactions',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ idAction: TrelloIDSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          shortName: v.pipe(
            v.string(),
            v.description('The primary `shortName` of the emoji to add. See [/emoji](#emoji)'),
          ),
          skinVariation: v.pipe(
            v.string(),
            v.description('The `skinVariation` of the emoji to add. See [/emoji](#emoji)'),
          ),
          native: v.pipe(
            v.string(),
            v.description('The emoji to add as a native unicode emoji. See [/emoji](#emoji)'),
          ),
          unified: v.pipe(
            v.string(),
            v.description('The `unified` value of the emoji to add. See [/emoji](#emoji)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactions/:id',
    describeRoute({
      tags: [],
      summary: "Get Action's Reaction",
      description: 'Get information for a reaction',
      operationId: 'get-actions-idaction-reactions-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction/reactions/:id',
    describeRoute({
      tags: [],
      summary: "Delete Action's Reaction",
      description: 'Deletes a reaction\n',
      operationId: 'delete-actions-idaction-reactions-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/reactionsSummary',
    describeRoute({
      tags: [],
      summary: "List Action's summary of Reactions",
      description: 'List a summary of all reactions for an action',
      operationId: 'get-actions-idaction-reactionsummary',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ idAction: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
