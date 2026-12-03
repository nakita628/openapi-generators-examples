import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ContactdbSegmentsSchema, ContactdbSegmentsConditionsSchema } from '../components'

export const contactdbHandler = new Hono()
  .get(
    '/contactdb/custom_fields',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/custom_fields',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
        { examples: [{ name: 'pet', type: 'text' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/custom_fields/:custom_field_id',
    tbValidator(
      'param',
      Type.Object({
        custom_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/custom_fields/:custom_field_id',
    tbValidator(
      'param',
      Type.Object({
        custom_field_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ name: Type.String() }, { examples: [{ name: 'your list name' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Array(Type.Integer(), { examples: [[1, 2, 3, 4]] })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id',
    tbValidator('param', Type.Object({ list_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        list_id: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id',
    tbValidator('param', Type.Object({ list_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delete_contacts: Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/lists/:list_id',
    tbValidator('param', Type.Object({ list_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'The new name for your list. ' }) },
        { examples: [{ name: 'newlistname' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id/recipients',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(Type.Integer(), { examples: [['recipient_id1', 'recipient_id2']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        recipient_id: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    tbValidator(
      'param',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        recipient_id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        list_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        recipient_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        page_size: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          age: Type.Optional(Type.Integer()),
          email: Type.String({
            format: 'email',
            description: 'The email address of the recipient.',
          }),
          first_name: Type.Optional(
            Type.String({ description: 'The first name of the recipient.' }),
          ),
          last_name: Type.Optional(Type.String({ description: 'The last name of the recipient.' })),
        }),
        {
          examples: [
            [
              { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
              { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
            ],
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(Type.String(), { examples: [['recipient_id1', 'recipient_id2']] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/recipients',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          email: Type.String({ format: 'email' }),
          first_name: Type.Optional(
            Type.String({
              description:
                'The first name of the recipient. This is one of the default custom fields.',
            }),
          ),
          last_name: Type.Optional(
            Type.String({
              description:
                'The last name of the recipient. This is one of the default custom fields.',
            }),
          ),
        }),
        { examples: [[{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }]] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/billable_count',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/count',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/search',
    tbValidator('query', Type.Object({ '{field_name}': Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients/search',
    tbValidator(
      'json',
      Type.Object(
        { conditions: Type.Array(Type.Any()), list_id: Type.Integer() },
        {
          examples: [
            {
              conditions: [
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              ],
              list_id: -27497588,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id',
    tbValidator('param', Type.Object({ recipient_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients/:recipient_id',
    tbValidator('param', Type.Object({ recipient_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id/lists',
    tbValidator('param', Type.Object({ recipient_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/reserved_fields',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/segments',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', ContactdbSegmentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id',
    tbValidator('param', Type.Object({ segment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        segment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/segments/:segment_id',
    tbValidator('param', Type.Object({ segment_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delete_contacts: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Null()])),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/segments/:segment_id',
    tbValidator('param', Type.Object({ segment_id: Type.String() })),
    tbValidator('query', Type.Object({ segment_id: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          conditions: Type.Optional(
            Type.Array(ContactdbSegmentsConditionsSchema, {
              description: 'The conditions by which this segment should be created.',
            }),
          ),
          list_id: Type.Optional(
            Type.Number({
              description: 'The list ID you would like this segment to be built from.',
            }),
          ),
          name: Type.String(),
        },
        {
          examples: [
            {
              conditions: [{ and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' }],
              list_id: 5,
              name: 'The Millers',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id/recipients',
    tbValidator(
      'param',
      Type.Object({
        segment_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        page_size: Type.Optional(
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
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/status',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
