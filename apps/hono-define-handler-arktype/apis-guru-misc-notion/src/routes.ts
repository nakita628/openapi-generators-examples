import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV1BlocksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteV1BlocksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV1BlocksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'paragraph?': type({
        'rich_text?': type(
          type({ 'text?': type({ 'content?': 'string' }), 'type?': 'string' }),
        ).array(),
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1BlocksIdChildrenHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'page_size?': 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV1BlocksIdChildrenHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'child_page?': type({ 'title?': 'string' }),
      'created_time?': 'string',
      'has_children?': 'boolean',
      'id?': 'string',
      'last_edited_time?': 'string',
      'object?': 'string',
      'type?': 'string',
    })['~standard'],
  },
})

export const getV1CommentsHandler = defineHandler({
  query: { '~standard': type({ 'block_id?': 'string', 'page_size?': 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  form: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1DatabasesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
        'Link?': type({ 'id?': 'string', 'name?': 'string', 'type?': 'string', 'url?': type({}) }),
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
    })['~standard'],
  },
})

export const patchV1DatabasesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'properties?': type({ 'Wine Pairing?': type({ 'rich_text?': type({}) }) }),
      'title?': type(type({ 'text?': type({ 'content?': 'string' }) })).array(),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
        'Link?': type({ 'id?': 'string', 'name?': 'string', 'type?': 'string', 'url?': type({}) }),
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
    })['~standard'],
  },
})

export const postV1DatabasesIdQueryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'filter?': type({ 'property?': 'string', 'select?': type({ 'equals?': 'string' }) }),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1PagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string', '?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const patchV1PagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'properties?': type({ 'Status?': type({ 'select?': type({ 'name?': 'string' }) }) }),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getV1PagesPageIdPropertiesPropertyIdHandler = defineHandler({
  param: { '~standard': type({ page_id: 'string', property_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'object?': 'string',
      'select?': type({ 'color?': 'string', 'id?': 'string', 'name?': 'string' }),
      'type?': 'string',
    })['~standard'],
  },
})

export const getV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'notion-version?': 'string' })['~standard'] },
  form: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'avatar_url?': 'unknown | null',
      'id?': 'string',
      'name?': 'string',
      'object?': 'string',
      'person?': type({ 'email?': 'string' }),
      'type?': 'string',
    })['~standard'],
  },
})
