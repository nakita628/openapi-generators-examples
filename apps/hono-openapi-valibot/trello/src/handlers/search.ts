import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BoardSchema,
  CardSchema,
  TrelloIDSchema,
  MemberSchema,
  OrganizationSchema,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/search',
    describeRoute({
      tags: [],
      summary: 'Search Trello',
      description: "Find what you're looking for in Trello",
      operationId: 'get-search',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.array(v.union([MemberSchema, CardSchema, BoardSchema, OrganizationSchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16834)),
        idBoards: v.optional(v.union([v.literal('mine'), TrelloIDSchema])),
        idOrganizations: v.optional(v.string()),
        idCards: v.optional(v.string()),
        modelTypes: v.optional(v.string(), 'all'),
        board_fields: v.optional(v.string(), 'name,idOrganization'),
        boards_limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        board_organization: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        card_fields: v.optional(v.string(), 'all'),
        cards_limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        cards_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.maxValue(100),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        card_board: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        card_list: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        card_members: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        card_stickers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        card_attachments: v.optional(v.string(), 'false'),
        organization_fields: v.optional(v.string(), 'name,displayName'),
        organizations_limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        member_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username,confirmed'),
        members_limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        partial: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/members/',
    describeRoute({
      tags: [],
      summary: 'Search for Members',
      description: 'Search for Trello members.',
      operationId: 'get-search-members',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(v.array(MemberSchema)) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16394)),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 20 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.maxValue(20),
            ),
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
        idBoard: v.optional(TrelloIDSchema),
        idOrganization: v.optional(TrelloIDSchema),
        onlyOrgMembers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
