import { t, type UnwrapSchema } from 'elysia'
import {
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
  SelfMailerSchema,
} from '../../components/schemas'

export const SelfMailersModel = {
  self_mailer_retrieveParams: t.Object({
    sfm_id: t.String({
      pattern: '^sfm_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `sfm_`.',
    }),
  }),
  self_mailer_deleteParams: t.Object({
    sfm_id: t.String({
      pattern: '^sfm_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `sfm_`.',
    }),
  }),
  self_mailers_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    include: t.Optional(t.Array(t.String())),
    date_created: t.Optional(DateFilterSchema),
    metadata: t.Optional(MetadataSchema),
    size: t.Optional(
      t.Array(
        t.UnionEnum(['6x18_bifold', '11x9_bifold', '12x9_bifold', '17.75x9_trifold'], {
          description:
            'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
          default: '6x18_bifold',
        }),
      ),
    ),
    scheduled: t.Optional(t.Boolean()),
    send_date: t.Optional(
      t.Union([t.Unknown(), t.Unknown()], {
        description:
          'A timestamp in ISO 8601 format which specifies a date after the current time and up to 180 days in the future to send the letter off for production. Setting a send date overrides the default [cancellation window](#section/Cancellation-Windows) applied to the mailpiece. Until the `send_date` has passed, the mailpiece can be canceled. If a date in the format `2017-11-01` is passed, it will evaluate to midnight UTC of that date (`2017-11-01T00:00:00.000Z`). If a datetime is passed, that exact time will be used. A `send_date` passed with no time zone will default to UTC, while a `send_date` passed with a time zone will be converted to UTC.',
      }),
    ),
    mail_type: t.Optional(
      t.UnionEnum(['usps_first_class', 'usps_standard'], {
        description:
          'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
        default: 'usps_first_class',
      }),
    ),
    sort_by: t.Optional(
      t.Intersect([
        t.Object({
          date_created: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
          send_date: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    campaign_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^(cmp|camp)_[a-zA-Z0-9]+$',
          title: 'campaign_id',
          description:
            'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.UnionEnum(['processed', 'rendered', 'failed'], {
        description:
          'A string describing the PDF render status:\n* `processed` - the rendering process is currently in progress.\n* `rendered` - a PDF has been successfully rendered of the mailpiece.\n* `failed` - one or more issues has caused the rendering process to fail.\n',
        default: undefined,
      }),
    ),
  }),
  self_mailers_listResponse200: t.Intersect([
    ListSchema,
    t.Object({
      data: t.Optional(t.Array(SelfMailerSchema, { description: 'list of self_mailers' })),
    }),
  ]),
  self_mailer_createQuery: t.Object({
    idempotency_key: t.Optional(
      t.String({ maxLength: 256, example: '026e7634-24d7-486c-a0bb-4a17fd0eebc5' }),
    ),
  }),
  self_mailer_createHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.String({ maxLength: 256, example: '026e7634-24d7-486c-a0bb-4a17fd0eebc5' }),
    ),
  }),
} as const

export type SelfMailersModel = {
  [k in keyof typeof SelfMailersModel]: UnwrapSchema<(typeof SelfMailersModel)[k]>
}
