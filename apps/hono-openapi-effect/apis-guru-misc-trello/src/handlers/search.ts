import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      operationId: 'getSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getSearch()',
      tags: ['search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          idBoards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('mine'))),
          idOrganizations: Schema.String,
          idCards: Schema.optionalKey(Schema.String),
          modelTypes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name and idOrganization')),
          ),
          boards_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          cards_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
          cards_page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          card_board: Schema.optionalKey(Schema.String),
          card_list: Schema.optionalKey(Schema.String),
          card_members: Schema.optionalKey(Schema.String),
          card_stickers: Schema.optionalKey(Schema.String),
          card_attachments: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
          ),
          organizations_limit: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('10')),
          ),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username and confirmed'),
            ),
          ),
          members_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
          partial: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/members',
    describeRoute({
      operationId: 'getSearchMembers',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getSearchMembers()',
      tags: ['search'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('8'))),
          idBoard: Schema.optionalKey(Schema.String),
          idOrganization: Schema.optionalKey(Schema.String),
          onlyOrgMembers: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
