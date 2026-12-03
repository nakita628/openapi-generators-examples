import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BlocksId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'paragraph?': type({
          'text?': type(
            type({
              'annotations?': type({
                'bold?': 'boolean',
                'code?': 'boolean',
                'color?': 'string',
                'italic?': 'boolean',
                'strikethrough?': 'boolean',
                'underline?': 'boolean',
              }),
              'href?': 'unknown | null',
              'plain_text?': 'string',
              'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
              'type?': 'string',
            }),
          ).array(),
        }),
        'type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BlocksId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'archived?': 'boolean',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'paragraph?': type({
          'text?': type(
            type({
              'annotations?': type({
                'bold?': 'boolean',
                'code?': 'boolean',
                'color?': 'string',
                'italic?': 'boolean',
                'strikethrough?': 'boolean',
                'underline?': 'boolean',
              }),
              'href?': 'unknown | null',
              'plain_text?': 'string',
              'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
              'type?': 'string',
            }),
          ).array(),
        }),
        'type?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BlocksId: t.procedure
    .input(
      type({
        id: 'string',
        'paragraph?': type({
          'rich_text?': type(
            type({ 'text?': type({ 'content?': 'string' }), 'type?': 'string' }),
          ).array(),
        }),
      }),
    )
    .output(
      type({
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'paragraph?': type({
          'text?': type(
            type({
              'annotations?': type({
                'bold?': 'boolean',
                'code?': 'boolean',
                'color?': 'string',
                'italic?': 'boolean',
                'strikethrough?': 'boolean',
                'underline?': 'boolean',
              }),
              'href?': 'unknown | null',
              'plain_text?': 'string',
              'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
              'type?': 'string',
            }),
          ).array(),
        }),
        'type?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BlocksIdChildren: t.procedure
    .input(type({ id: 'string', 'page_size?': 'string' }))
    .output(
      type({
        'has_more?': 'boolean',
        'next_cursor?': 'unknown | null',
        'object?': 'string',
        'results?': type(
          type({
            'created_time?': 'string',
            'has_children?': 'boolean',
            'id?': 'string',
            'last_edited_time?': 'string',
            'object?': 'string',
            'paragraph?': type({
              'text?': type(
                type({
                  'annotations?': type({
                    'bold?': 'boolean',
                    'code?': 'boolean',
                    'color?': 'string',
                    'italic?': 'boolean',
                    'strikethrough?': 'boolean',
                    'underline?': 'boolean',
                  }),
                  'href?': 'unknown | null',
                  'plain_text?': 'string',
                  'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                  'type?': 'string',
                }),
              ).array(),
            }),
            'type?': 'string',
            'unsupported?': type({}),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BlocksIdChildren: t.procedure
    .input(
      type({
        id: 'string',
        'children?': type(
          type({
            'heading_2?': type({
              'text?': type(
                type({ 'text?': type({ 'content?': 'string' }), 'type?': 'string' }),
              ).array(),
            }),
            'object?': 'string',
            'paragraph?': type({
              'rich_text?': type(
                type({
                  'text?': type({ 'content?': 'string', 'link?': type({ 'url?': 'string' }) }),
                  'type?': 'string',
                }),
              ).array(),
            }),
            'type?': 'string',
          }),
        ).array(),
      }),
    )
    .output(
      type({
        'child_page?': type({ 'title?': 'string' }),
        'created_time?': 'string',
        'has_children?': 'boolean',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'type?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Comments: t.procedure
    .input(type({ 'block_id?': 'string', 'page_size?': 'string' }))
    .output(
      type({
        'comment?': type({}),
        'has_more?': 'boolean',
        'next_cursor?': 'unknown | null',
        'object?': 'string',
        'results?': type(
          type({
            'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
            'created_time?': 'string',
            'discussion_id?': 'string',
            'id?': 'string',
            'last_edited_time?': 'string',
            'object?': 'string',
            'parent?': type({ 'block_id?': 'string', 'type?': 'string' }),
            'rich_text?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
          }),
        ).array(),
        'type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DatabasesId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'archived?': 'boolean',
        'cover?': 'unknown | null',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'icon?': 'unknown | null',
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'page_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'Author?': type({
            'id?': 'string',
            'multi_select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'name?': 'string',
            'type?': 'string',
          }),
          'Link?': type({
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'url?': type({}),
          }),
          'Name?': type({
            'id?': 'string',
            'name?': 'string',
            'title?': type({}),
            'type?': 'string',
          }),
          'Publisher?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Publishing/Release Date?': type({
            'date?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Read?': type({
            'checkbox?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Score /5?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Status?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Summary?': type({
            'id?': 'string',
            'name?': 'string',
            'rich_text?': type({}),
            'type?': 'string',
          }),
          'Type?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
        }),
        'title?': type(
          type({
            'annotations?': type({
              'bold?': 'boolean',
              'code?': 'boolean',
              'color?': 'string',
              'italic?': 'boolean',
              'strikethrough?': 'boolean',
              'underline?': 'boolean',
            }),
            'href?': 'unknown | null',
            'plain_text?': 'string',
            'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
            'type?': 'string',
          }),
        ).array(),
        'url?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DatabasesId: t.procedure
    .input(
      type({
        id: 'string',
        'properties?': type({ 'Wine Pairing?': type({ 'rich_text?': type({}) }) }),
        'title?': type(type({ 'text?': type({ 'content?': 'string' }) })).array(),
      }),
    )
    .output(
      type({
        'archived?': 'boolean',
        'cover?': 'unknown | null',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'icon?': 'unknown | null',
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'page_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'Author?': type({
            'id?': 'string',
            'multi_select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'name?': 'string',
            'type?': 'string',
          }),
          'Link?': type({
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'url?': type({}),
          }),
          'Name?': type({
            'id?': 'string',
            'name?': 'string',
            'title?': type({}),
            'type?': 'string',
          }),
          'Publisher?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Publishing/Release Date?': type({
            'date?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Read?': type({
            'checkbox?': type({}),
            'id?': 'string',
            'name?': 'string',
            'type?': 'string',
          }),
          'Score /5?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Status?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Summary?': type({
            'id?': 'string',
            'name?': 'string',
            'rich_text?': type({}),
            'type?': 'string',
          }),
          'Type?': type({
            'id?': 'string',
            'name?': 'string',
            'select?': type({
              'options?': type(
                type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
              ).array(),
            }),
            'type?': 'string',
          }),
          'Wine Pairing?': type({
            'id?': 'string',
            'name?': 'string',
            'rich_text?': type({}),
            'type?': 'string',
          }),
        }),
        'title?': type(
          type({
            'annotations?': type({
              'bold?': 'boolean',
              'code?': 'boolean',
              'color?': 'string',
              'italic?': 'boolean',
              'strikethrough?': 'boolean',
              'underline?': 'boolean',
            }),
            'href?': 'unknown | null',
            'plain_text?': 'string',
            'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
            'type?': 'string',
          }),
        ).array(),
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DatabasesIdQuery: t.procedure
    .input(
      type({
        id: 'string',
        'filter?': type({ 'property?': 'string', 'select?': type({ 'equals?': 'string' }) }),
      }),
    )
    .output(
      type({
        'has_more?': 'boolean',
        'next_cursor?': 'unknown | null',
        'object?': 'string',
        'results?': type(
          type({
            'archived?': 'boolean',
            'cover?': 'unknown | null',
            'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
            'created_time?': 'string',
            'icon?': 'unknown | null',
            'id?': 'string',
            'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
            'last_edited_time?': 'string',
            'object?': 'string',
            'parent?': type({ 'database_id?': 'string', 'type?': 'string' }),
            'properties?': type({
              'Author?': type({
                'id?': 'string',
                'multi_select?': type(
                  type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                ).array(),
                'type?': 'string',
              }),
              'Link?': type({ 'id?': 'string', 'type?': 'string', 'url?': 'string' }),
              'Name?': type({
                'id?': 'string',
                'title?': type(
                  type({
                    'annotations?': type({
                      'bold?': 'boolean',
                      'code?': 'boolean',
                      'color?': 'string',
                      'italic?': 'boolean',
                      'strikethrough?': 'boolean',
                      'underline?': 'boolean',
                    }),
                    'href?': 'unknown | null',
                    'plain_text?': 'string',
                    'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                    'type?': 'string',
                  }),
                ).array(),
                'type?': 'string',
              }),
              'Publisher?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
              'Publishing/Release Date?': type({
                'date?': type({
                  'end?': 'unknown | null',
                  'start?': 'string',
                  'time_zone?': 'unknown | null',
                }),
                'id?': 'string',
                'type?': 'string',
              }),
              'Read?': type({ 'checkbox?': 'boolean', 'id?': 'string', 'type?': 'string' }),
              'Score /5?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
              'Status?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
              'Summary?': type({ 'id?': 'string', 'rich_text?': 'unknown[]', 'type?': 'string' }),
              'Type?': type({
                'id?': 'string',
                'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
                'type?': 'string',
              }),
            }),
            'url?': 'string',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PagesId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'archived?': 'boolean',
        'cover?': 'unknown | null',
        'created_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'created_time?': 'string',
        'icon?': type({ 'emoji?': 'string', 'type?': 'string' }),
        'id?': 'string',
        'last_edited_by?': type({ 'id?': 'string', 'object?': 'string' }),
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'page_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'title?': type({
            'id?': 'string',
            'title?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
            'type?': 'string',
          }),
        }),
        'url?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PagesId: t.procedure
    .input(
      type({
        id: 'string',
        'properties?': type({ 'Status?': type({ 'select?': type({ 'name?': 'string' }) }) }),
      }),
    )
    .output(
      type({
        'archived?': 'boolean',
        'created_time?': 'string',
        'id?': 'string',
        'last_edited_time?': 'string',
        'object?': 'string',
        'parent?': type({ 'database_id?': 'string', 'type?': 'string' }),
        'properties?': type({
          'Author?': type({
            'id?': 'string',
            'multi_select?': type(
              type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            ).array(),
            'type?': 'string',
          }),
          'Link?': type({ 'id?': 'string', 'type?': 'string', 'url?': 'string' }),
          'Name?': type({
            'id?': 'string',
            'title?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
            'type?': 'string',
          }),
          'Publisher?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
          'Publishing/Release Date?': type({
            'date?': type({ 'end?': 'unknown | null', 'start?': 'string' }),
            'id?': 'string',
            'type?': 'string',
          }),
          'Read?': type({ 'checkbox?': 'boolean', 'id?': 'string', 'type?': 'string' }),
          'Score /5?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
          'Status?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
          'Summary?': type({
            'id?': 'string',
            'rich_text?': type(
              type({
                'annotations?': type({
                  'bold?': 'boolean',
                  'code?': 'boolean',
                  'color?': 'string',
                  'italic?': 'boolean',
                  'strikethrough?': 'boolean',
                  'underline?': 'boolean',
                }),
                'href?': 'unknown | null',
                'plain_text?': 'string',
                'text?': type({ 'content?': 'string', 'link?': 'unknown | null' }),
                'type?': 'string',
              }),
            ).array(),
            'type?': 'string',
          }),
          'Type?': type({
            'id?': 'string',
            'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
            'type?': 'string',
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PagesPageIdPropertiesPropertyId: t.procedure
    .input(type({ page_id: 'string', property_id: 'string' }))
    .output(
      type({
        'object?': 'string',
        'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
        'type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'avatar_url?': 'unknown | null',
        'id?': 'string',
        'name?': 'string',
        'object?': 'string',
        'person?': type({ 'email?': 'string' }),
        'type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
