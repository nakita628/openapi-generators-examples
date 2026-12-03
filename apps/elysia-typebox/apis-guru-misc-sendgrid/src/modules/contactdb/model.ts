import { t, type UnwrapSchema } from 'elysia'
import {
  ContactdbCustomFieldWithIdSchema,
  ContactdbListSchema,
  ContactdbRecipientSchema,
  ContactdbSegmentsSchema,
  ContactdbSegmentsConditionsSchema,
} from '../../components/schemas'

export const ContactdbModel = {
  GETContactdbCustomFieldsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbCustomFieldsResponse200: t.Object(
    { custom_fields: t.Array(ContactdbCustomFieldWithIdSchema) },
    { title: 'List All Custom Fields response' },
  ),
  POSTContactdbCustomFieldsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTContactdbCustomFieldsBody: t.Object(
    { name: t.Optional(t.String()), type: t.Optional(t.String()) },
    { example: { name: 'pet', type: 'text' } },
  ),
  GETContactdbCustomFieldsCustomFieldIdParams: t.Object({
    custom_field_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  GETContactdbCustomFieldsCustomFieldIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbCustomFieldsCustomFieldIdParams: t.Object({
    custom_field_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  DELETEContactdbCustomFieldsCustomFieldIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbListsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbListsResponse200: t.Object(
    { lists: t.Array(ContactdbListSchema) },
    { title: 'List All Lists response' },
  ),
  POSTContactdbListsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTContactdbListsBody: t.Object(
    { name: t.String() },
    { example: { name: 'your list name' }, title: 'Create a List request' },
  ),
  DELETEContactdbListsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbListsBody: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    example: [1, 2, 3, 4],
  }),
  DELETEContactdbListsResponse204: t.Unknown(),
  GETContactdbListsListIdParams: t.Object({ list_id: t.String() }),
  GETContactdbListsListIdQuery: t.Object({
    list_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETContactdbListsListIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbListsListIdParams: t.Object({ list_id: t.String() }),
  DELETEContactdbListsListIdQuery: t.Object({
    delete_contacts: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  DELETEContactdbListsListIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbListsListIdBody: t.Unknown(),
  DELETEContactdbListsListIdResponse202: t.Unknown(),
  PATCHContactdbListsListIdParams: t.Object({ list_id: t.String() }),
  PATCHContactdbListsListIdQuery: t.Object({ list_id: t.Integer({ maximum: 9007199254740991 }) }),
  PATCHContactdbListsListIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHContactdbListsListIdBody: t.Object(
    { name: t.String({ description: 'The new name for your list. ' }) },
    { example: { name: 'newlistname' }, title: 'Update a List request' },
  ),
  PATCHContactdbListsListIdResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The ID of the list' })),
    name: t.Optional(t.String({ description: 'The new name for the list' })),
    recipient_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of recipients on the list' }),
    ),
  }),
  GETContactdbListsListIdRecipientsParams: t.Object({
    list_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  GETContactdbListsListIdRecipientsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    list_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  GETContactdbListsListIdRecipientsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbListsListIdRecipientsResponse200: t.Object({
    recipients: t.Optional(t.Array(ContactdbRecipientSchema)),
  }),
  GETContactdbListsListIdRecipientsResponse404: t.Object({}),
  POSTContactdbListsListIdRecipientsParams: t.Object({
    list_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  POSTContactdbListsListIdRecipientsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTContactdbListsListIdRecipientsBody: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    example: ['recipient_id1', 'recipient_id2'],
  }),
  POSTContactdbListsListIdRecipientsResponse201: t.Unknown(),
  POSTContactdbListsListIdRecipientsRecipientIdParams: t.Object({
    list_id: t.Integer({ maximum: 9007199254740991 }),
    recipient_id: t.String(),
  }),
  POSTContactdbListsListIdRecipientsRecipientIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTContactdbListsListIdRecipientsRecipientIdResponse201: t.Unknown(),
  DELETEContactdbListsListIdRecipientsRecipientIdParams: t.Object({
    list_id: t.Integer({ maximum: 9007199254740991 }),
    recipient_id: t.String(),
  }),
  DELETEContactdbListsListIdRecipientsRecipientIdQuery: t.Object({
    list_id: t.Integer({ maximum: 9007199254740991 }),
    recipient_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  DELETEContactdbListsListIdRecipientsRecipientIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbListsListIdRecipientsRecipientIdBody: t.Unknown(),
  DELETEContactdbListsListIdRecipientsRecipientIdResponse204: t.Unknown(),
  GETContactdbRecipientsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETContactdbRecipientsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbRecipientsResponse200: t.Object(
    { recipients: t.Array(t.Object({})) },
    { title: 'List Recipients response' },
  ),
  GETContactdbRecipientsResponse400: t.Object({}),
  POSTContactdbRecipientsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTContactdbRecipientsBody: t.Array(
    t.Object({
      age: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      email: t.String({ format: 'email', description: 'The email address of the recipient.' }),
      first_name: t.Optional(t.String({ description: 'The first name of the recipient.' })),
      last_name: t.Optional(t.String({ description: 'The last name of the recipient.' })),
    }),
    {
      example: [
        { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
        { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
      ],
    },
  ),
  DELETEContactdbRecipientsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbRecipientsBody: t.Array(t.String(), {
    example: ['recipient_id1', 'recipient_id2'],
  }),
  DELETEContactdbRecipientsResponse200: t.Object({}),
  PATCHContactdbRecipientsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHContactdbRecipientsBody: t.Array(
    t.Object({
      email: t.String({ format: 'email' }),
      first_name: t.Optional(
        t.String({
          description: 'The first name of the recipient. This is one of the default custom fields.',
        }),
      ),
      last_name: t.Optional(
        t.String({
          description: 'The last name of the recipient. This is one of the default custom fields.',
        }),
      ),
    }),
    { example: [{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }] },
  ),
  GETContactdbRecipientsBillableCountHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbRecipientsCountHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbRecipientsSearchQuery: t.Object({ '{field_name}': t.Optional(t.String()) }),
  GETContactdbRecipientsSearchHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbRecipientsSearchResponse200: t.Object({
    recipients: t.Optional(t.Array(ContactdbRecipientSchema)),
  }),
  POSTContactdbRecipientsSearchBody: t.Object(
    {
      conditions: t.Array(t.Unknown()),
      list_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    },
    {
      example: {
        conditions: [
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
          { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
        ],
        list_id: -27497588,
      },
    },
  ),
  POSTContactdbRecipientsSearchResponse200: t.Object({
    recipient_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    recipients: t.Optional(
      t.Array(
        t.Object({
          created_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          custom_fields: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                name: t.Optional(t.String()),
                type: t.Optional(t.String()),
                value: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()])),
              }),
            ),
          ),
          email: t.Optional(t.String()),
          first_name: t.Optional(t.String()),
          id: t.Optional(t.String()),
          last_clicked: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          last_emailed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          last_opened: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          updated_at: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
  }),
  GETContactdbRecipientsRecipientIdParams: t.Object({ recipient_id: t.String() }),
  GETContactdbRecipientsRecipientIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbRecipientsRecipientIdResponse400: t.Object({}),
  GETContactdbRecipientsRecipientIdResponse404: t.Object({}),
  DELETEContactdbRecipientsRecipientIdParams: t.Object({ recipient_id: t.String() }),
  DELETEContactdbRecipientsRecipientIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbRecipientsRecipientIdResponse204: t.Object({}),
  GETContactdbRecipientsRecipientIdListsParams: t.Object({ recipient_id: t.String() }),
  GETContactdbRecipientsRecipientIdListsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbRecipientsRecipientIdListsResponse200: t.Object({
    lists: t.Optional(t.Array(ContactdbListSchema)),
  }),
  GETContactdbReservedFieldsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbReservedFieldsResponse200: t.Object({
    reserved_fields: t.Optional(
      t.Array(t.Object({ name: t.Optional(t.String()), type: t.Optional(t.String()) })),
    ),
  }),
  GETContactdbSegmentsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbSegmentsResponse200: t.Object(
    { segments: t.Array(ContactdbSegmentsSchema) },
    { title: 'List All Segments response' },
  ),
  POSTContactdbSegmentsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbSegmentsSegmentIdParams: t.Object({ segment_id: t.String() }),
  GETContactdbSegmentsSegmentIdQuery: t.Object({
    segment_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  GETContactdbSegmentsSegmentIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbSegmentsSegmentIdParams: t.Object({ segment_id: t.String() }),
  DELETEContactdbSegmentsSegmentIdQuery: t.Object({ delete_contacts: t.Optional(t.Boolean()) }),
  DELETEContactdbSegmentsSegmentIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEContactdbSegmentsSegmentIdBody: t.Unknown(),
  DELETEContactdbSegmentsSegmentIdResponse204: t.Unknown(),
  PATCHContactdbSegmentsSegmentIdParams: t.Object({ segment_id: t.String() }),
  PATCHContactdbSegmentsSegmentIdQuery: t.Object({ segment_id: t.Optional(t.String()) }),
  PATCHContactdbSegmentsSegmentIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHContactdbSegmentsSegmentIdBody: t.Object(
    {
      conditions: t.Optional(
        t.Array(ContactdbSegmentsConditionsSchema, {
          description: 'The conditions by which this segment should be created.',
        }),
      ),
      list_id: t.Optional(
        t.Number({ description: 'The list ID you would like this segment to be built from.' }),
      ),
      name: t.String(),
    },
    {
      example: {
        conditions: [{ and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' }],
        list_id: 5,
        name: 'The Millers',
      },
    },
  ),
  GETContactdbSegmentsSegmentIdRecipientsParams: t.Object({
    segment_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  GETContactdbSegmentsSegmentIdRecipientsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETContactdbSegmentsSegmentIdRecipientsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbSegmentsSegmentIdRecipientsResponse200: t.Object(
    { recipients: t.Array(ContactdbRecipientSchema) },
    { title: 'List Recipients On a Segment response' },
  ),
  GETContactdbSegmentsSegmentIdRecipientsResponse400: t.Object({}),
  GETContactdbSegmentsSegmentIdRecipientsResponse404: t.Object({}),
  GETContactdbStatusHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETContactdbStatusResponse200: t.Object({
    status: t.Optional(
      t.Array(
        t.Object({
          '': t.Optional(t.String()),
          id: t.Optional(
            t.String({
              description:
                'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
              default: '',
            }),
          ),
          value: t.Optional(
            t.String({
              description:
                'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
              default: '',
            }),
          ),
        }),
      ),
    ),
  }),
} as const

export type ContactdbModel = {
  [k in keyof typeof ContactdbModel]: UnwrapSchema<(typeof ContactdbModel)[k]>
}
