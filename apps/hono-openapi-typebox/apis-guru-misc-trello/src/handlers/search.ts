import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          idBoards: Type.Optional(Type.String({ default: 'mine' })),
          idOrganizations: Type.String(),
          idCards: Type.Optional(Type.String()),
          modelTypes: Type.Optional(Type.String({ default: 'all' })),
          board_fields: Type.Optional(Type.String({ default: 'name and idOrganization' })),
          boards_limit: Type.Optional(Type.String({ default: '10' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          cards_limit: Type.Optional(Type.String({ default: '10' })),
          cards_page: Type.Optional(Type.String({ default: '0' })),
          card_board: Type.Optional(Type.String()),
          card_list: Type.Optional(Type.String()),
          card_members: Type.Optional(Type.String()),
          card_stickers: Type.Optional(Type.String()),
          card_attachments: Type.Optional(Type.String()),
          organization_fields: Type.Optional(Type.String({ default: 'name and displayName' })),
          organizations_limit: Type.Optional(Type.String({ default: '10' })),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials, username and confirmed' }),
          ),
          members_limit: Type.Optional(Type.String({ default: '10' })),
          partial: Type.Optional(Type.String()),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          limit: Type.Optional(Type.String({ default: '8' })),
          idBoard: Type.Optional(Type.String()),
          idOrganization: Type.Optional(Type.String()),
          onlyOrgMembers: Type.Optional(Type.String()),
          key: Type.String(),
          token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
