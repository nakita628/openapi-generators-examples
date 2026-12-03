import { t, type UnwrapSchema } from 'elysia'

export const NotesModel = {
  GetNotesbyorderIdQuery: t.Object({
    'target.id': t.String({ example: '1172452900788-01', description: 'ID of the order.' }),
    perPage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 20,
        description: 'Number of notes per page. Maximum: 30.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Number of the page to be retrieved.',
      }),
    ),
    reason: t.Optional(t.String({ example: 'data-validation' })),
  }),
  GetNotesbyorderIdHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  GetNotesbyorderIdResponse200: t.Unknown(),
  NewNoteHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  NewNoteBody: t.Object({
    description: t.String({
      example: 'Order ID in the marketplace is 786-09.',
      description: 'Note description. Maximum number of characters: 2000.',
    }),
    domain: t.String({ example: 'oms', description: 'Note domain.' }),
    target: t.Object(
      {
        id: t.Optional(t.String({ example: 'v964735bdev-01', description: 'Target ID.' })),
        type: t.Optional(t.String({ example: 'order', description: 'Target type.' })),
        url: t.Optional(
          t.String({
            example:
              'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
            description: 'Target URL.',
          }),
        ),
      },
      { description: 'Target.' },
    ),
  }),
  NewNoteResponse200: t.Unknown(),
  GetNoteParams: t.Object({
    noteId: t.String({ example: '654321cba', description: "Note's ID." }),
  }),
  GetNoteQuery: t.Object({ reason: t.Optional(t.String({ example: 'data-validation' })) }),
  GetNoteHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  GetNoteResponse200: t.Unknown(),
} as const

export type NotesModel = { [k in keyof typeof NotesModel]: UnwrapSchema<(typeof NotesModel)[k]> }
