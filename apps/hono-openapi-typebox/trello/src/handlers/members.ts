import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BlockedKeySchema,
  BoardFieldsSchema,
  BoardSchema,
  BoardBackgroundSchema,
  BoardStarsSchema,
  ChannelSchema,
  CardSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationSchema,
  NotificationChannelSettingsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  SavedSearchSchema,
  TokenSchema,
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

export const membersHandler = new Hono()
  .get(
    '/members/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Member',
      description: 'Get a member',
      operationId: 'get-members=id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([MemberSchema]))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          boards: Type.Optional(Type.String()),
          boardBackgrounds: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('custom'),
                Type.Literal('default'),
                Type.Literal('none'),
                Type.Literal('premium'),
              ],
              { default: 'none' },
            ),
          ),
          boardsInvited: Type.Optional(
            Type.Union([
              Type.Literal('closed'),
              Type.Literal('members'),
              Type.Literal('open'),
              Type.Literal('organization'),
              Type.Literal('pinned'),
              Type.Literal('public'),
              Type.Literal('starred'),
              Type.Literal('unpinned'),
            ]),
          ),
          boardsInvited_fields: Type.Optional(
            Type.Intersect([BoardFieldsSchema], { default: 'name,closed,idOrganization,pinned' }),
          ),
          boardStars: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          cards: Type.Optional(Type.String({ default: 'none' })),
          customBoardBackgrounds: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
          ),
          customEmoji: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
          ),
          customStickers: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
          ),
          fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
          notifications: Type.Optional(Type.String()),
          organizations: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('members'),
                Type.Literal('none'),
                Type.Literal('public'),
              ],
              { default: 'none' },
            ),
          ),
          organization_fields: Type.Optional(
            Type.Intersect([OrganizationFieldsSchema], { default: 'all' }),
          ),
          organization_paid_account: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          organizationsInvited: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('members'),
                Type.Literal('none'),
                Type.Literal('public'),
              ],
              { default: 'none' },
            ),
          ),
          organizationsInvited_fields: Type.Optional(
            Type.Intersect([OrganizationFieldsSchema], { default: 'all' }),
          ),
          paid_account: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          savedSearches: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tokens: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none')], { default: 'none' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Member',
      description: 'Update a Member',
      operationId: 'put-members-id',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([MemberSchema]))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fullName: Type.Optional(Type.String()),
          initials: Type.Optional(Type.String({ minLength: 1, maxLength: 4 })),
          username: Type.Optional(Type.String()),
          bio: Type.Optional(Type.String()),
          avatarSource: Type.Optional(
            Type.Union([Type.Literal('gravatar'), Type.Literal('none'), Type.Literal('upload')]),
          ),
          'prefs/colorBlind': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'prefs/locale': Type.Optional(Type.String()),
          'prefs/minutesBetweenSummaries': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Member',
      description: 'Get a particular property of a member',
      operationId: 'get-members-id-field',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([MemberSchema]))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    describeRoute({
      tags: [],
      summary: "Get a Member's Actions",
      description: 'List the actions for a member',
      operationId: 'get-members-id-actions',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Union([MemberSchema])))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    describeRoute({
      tags: [],
      summary: "Get Member's custom Board backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-boardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Union([BoardBackgroundSchema])))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('custom'),
                Type.Literal('default'),
                Type.Literal('none'),
                Type.Literal('premium'),
              ],
              { default: 'all' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardBackgrounds',
    describeRoute({
      tags: [],
      summary: 'Upload new boardBackground for Member',
      description: 'Upload a new boardBackground',
      operationId: 'post-members-id-boardbackgrounds-1',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Union([BoardBackgroundSchema])))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ file: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Get a boardBackground of a Member',
      description: "Get a member's board background",
      operationId: 'get-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BoardBackgroundSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('brightness'),
                Type.Literal('fullSizeUrl'),
                Type.Literal('scaled'),
                Type.Literal('tile'),
              ],
              { default: 'all' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: "Update a Member's custom Board background",
      description: 'Update a board background',
      operationId: 'put-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BoardBackgroundSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          brightness: Type.Optional(
            Type.Union([Type.Literal('dark'), Type.Literal('light'), Type.Literal('unknown')]),
          ),
          tile: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: "Delete a Member's custom Board background",
      description: 'Delete a board background',
      operationId: 'delete-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars',
    describeRoute({
      tags: [],
      summary: "Get a Member's boardStars",
      description: "List a member's board stars",
      operationId: 'get-members-id-boardstars',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardStars',
    describeRoute({
      tags: [],
      summary: 'Create Star for Board',
      description: 'Star a new board on behalf of a Member',
      operationId: 'post-members-id-boardstars',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BoardStarsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          idBoard: TrelloIDSchema,
          pos: Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Get a boardStar of Member',
      description: 'Get a specific boardStar',
      operationId: 'get-members-id-boardstars-idstar',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BoardStarsSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Update the position of a boardStar of Member',
      description: 'Update the position of a starred board',
      operationId: 'put-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pos: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Delete Star for Board',
      description: 'Unstar a board',
      operationId: 'delete-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    describeRoute({
      tags: [],
      summary: 'Get Boards that Member belongs to',
      description: 'Lists the boards that the user is a member of.',
      operationId: 'get-members-id-boards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(BoardSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('closed'),
                Type.Literal('members'),
                Type.Literal('open'),
                Type.Literal('organization'),
                Type.Literal('public'),
                Type.Literal('starred'),
              ],
              { default: 'all' },
            ),
          ),
          fields: Type.Optional(Type.Intersect([BoardFieldsSchema], { default: 'all' })),
          lists: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('closed'),
                Type.Literal('none'),
                Type.Literal('open'),
              ],
              { default: 'none' },
            ),
          ),
          organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          organization_fields: Type.Optional(
            Type.Intersect([OrganizationFieldsSchema], { default: 'name,displayName' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardsInvited',
    describeRoute({
      tags: [],
      summary: 'Get Boards the Member has been invited to',
      description: 'Get the boards the member has been invited to',
      operationId: 'get-members-id-boardsinvited',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(BoardSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([BoardFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get Cards the Member is on',
      description: 'Gets the cards a member is on',
      operationId: 'get-members-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CardSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('closed'),
                Type.Literal('complete'),
                Type.Literal('incomplete'),
                Type.Literal('none'),
                Type.Literal('open'),
                Type.Literal('visible'),
              ],
              { default: 'visible' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Board Backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-customboardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BoardBackgroundSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    describeRoute({
      tags: [],
      summary: 'Create a new custom Board Background',
      description: 'Upload a new custom board background',
      operationId: 'membersidcustomboardbackgrounds-1',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BoardBackgroundSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ file: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Get custom Board Background of Member',
      description: 'Get a specific custom board background',
      operationId: 'get-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BoardBackgroundSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([TrelloIDSchema, Type.String()]),
          idBackground: TrelloIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Update custom Board Background of Member',
      description: 'Update a specific custom board background',
      operationId: 'put-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BoardBackgroundSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([TrelloIDSchema, Type.String()]),
          idBackground: TrelloIDSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          brightness: Type.Optional(
            Type.Union([Type.Literal('dark'), Type.Literal('light'), Type.Literal('unknown')]),
          ),
          tile: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Delete custom Board Background of Member',
      description: 'Delete a specific custom board background',
      operationId: 'delete-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([TrelloIDSchema, Type.String()]),
          idBackground: TrelloIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji',
    describeRoute({
      tags: [],
      summary: "Get a Member's customEmojis",
      description: "Get a Member's uploaded custom Emojis",
      operationId: 'get-members-id-customemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomEmojiSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customEmoji',
    describeRoute({
      tags: [],
      summary: 'Create custom Emoji for Member',
      description: 'Create a new custom Emoji',
      operationId: 'post-members-id-customemoji',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomEmojiSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ file: Type.String(), name: Type.String({ minLength: 2, maxLength: 64 }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Emoji",
      description: "Get a Member's custom Emoji",
      operationId: 'membersidcustomemojiidemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomEmojiSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.Union([Type.Literal('name'), Type.Literal('url'), Type.Literal('all')], {
              default: 'all',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers',
    describeRoute({
      tags: [],
      summary: "Get Member's custom Stickers",
      description: "Get a Member's uploaded stickers",
      operationId: 'get-members-id-customstickers',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CustomStickerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customStickers',
    describeRoute({
      tags: [],
      summary: 'Create custom Sticker for Member',
      description: 'Upload a new custom sticker',
      operationId: 'post-members-id-customstickers',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomStickerSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ file: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Sticker",
      description: "Get a Member's custom Sticker",
      operationId: 'get-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomStickerSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(
            Type.Union([Type.Literal('scaled'), Type.Literal('url'), Type.Literal('all')], {
              default: 'all',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    describeRoute({
      tags: [],
      summary: "Delete a Member's custom Sticker",
      description: "Delete a Member's custom Sticker",
      operationId: 'delete-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    describeRoute({
      tags: [],
      summary: "Get Member's Notifications",
      description: "Get a member's notifications",
      operationId: 'get-members-id-notifications',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NotificationSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entities: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          display: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filter: Type.Optional(Type.String({ default: 'all' })),
          read_filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          memberCreator: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash,fullName,initials,username' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizations',
    describeRoute({
      tags: [],
      summary: "Get Member's Organizations",
      description: "Get a member's Workspaces",
      operationId: 'get-members-id-organizations',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OrganizationSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('members'),
                Type.Literal('none'),
                Type.Literal('public'),
              ],
              { default: 'all' },
            ),
          ),
          fields: Type.Optional(Type.Intersect([OrganizationFieldsSchema], { default: 'all' })),
          paid_account: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizationsInvited',
    describeRoute({
      tags: [],
      summary: 'Get Organizations a Member has been invited to',
      description: "Get a member's Workspaces they have been invited to",
      operationId: 'get-members-id-organizationsinvited',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OrganizationSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([OrganizationFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches',
    describeRoute({
      tags: [],
      summary: "Get Member's saved searched",
      description: 'List the saved searches of a Member',
      operationId: 'get-members-id-savedsearches',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SavedSearchSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/savedSearches',
    describeRoute({
      tags: [],
      summary: 'Create saved Search for Member',
      description: 'Create a saved search',
      operationId: 'post-members-id-savedsearches',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedSearchSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          query: Type.String(),
          pos: Type.Union([
            Type.Union([Type.Literal('top'), Type.Literal('bottom')]),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Get a saved search',
      description: 'Get a saved search',
      operationId: 'get-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), idSearch: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Update a saved search',
      description: 'Update a saved search',
      operationId: 'put-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedSearchSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), idSearch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          query: Type.Optional(Type.String()),
          pos: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Delete a saved search',
      description: 'Delete a saved search',
      operationId: 'delete-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), idSearch: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    describeRoute({
      tags: [],
      summary: "Get Member's Tokens",
      description: 'List a members app tokens',
      operationId: 'get-members-id-tokens',
      security: [{ OAuth2: ['read:member:trello', 'write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TokenSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          webhooks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/avatar',
    describeRoute({
      tags: [],
      summary: 'Create Avatar for Member',
      description: 'Create a new avatar for a member',
      operationId: 'membersidavatar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ file: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    describeRoute({
      tags: [],
      summary: 'Dismiss a message for Member',
      description: 'Dismiss a message',
      operationId: 'post-members-id-onetimemessagesdismissed',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    describeRoute({
      tags: [],
      summary: "Get a Member's notification channel settings",
      description: "Get a member's notification channel settings",
      operationId: 'get-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NotificationChannelSettingsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channel: ChannelSchema,
          blockedKeys: Type.Union([BlockedKeySchema, Type.Array(BlockedKeySchema)], {
            description: 'Blocked key or array of blocked keys.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    describeRoute({
      tags: [],
      summary: 'Get blocked notification keys of Member on this channel',
      description: 'Get blocked notification keys of Member on a specific channel',
      operationId: 'get-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]), channel: ChannelSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.Union([TrelloIDSchema, Type.String()]), channel: ChannelSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          blockedKeys: Type.Union([BlockedKeySchema, Type.Array(BlockedKeySchema)], {
            description: 'Singular key or array of notification keys',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel-blockedKeys',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotificationChannelSettingsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([TrelloIDSchema, Type.String()]),
          channel: ChannelSchema,
          blockedKeys: BlockedKeySchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
