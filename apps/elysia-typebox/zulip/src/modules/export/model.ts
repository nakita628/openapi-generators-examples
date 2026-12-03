import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  EmailAddressVisibilitySchema,
  JsonSuccessBaseSchema,
  RealmExportSchema,
} from '../../components/schemas'

export const ExportModel = {
  deleteRealmExportParams: t.Object({ export_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteRealmExportResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  getRealmExportsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        exports: t.Optional(
          t.Array(RealmExportSchema, {
            description:
              'An array of dictionaries where each dictionary contains\ndetails about a data export of the organization.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          exports: [
            {
              acting_user_id: 11,
              deleted_timestamp: null,
              export_type: 'public',
              export_time: 1722243168.134179,
              export_url:
                'http://example.zulipchat.com/user_avatars/exports/2/FprbwiF0c_sCN0O-rf-ryFtc/zulip-export-example-2024-07-29-10-12-48-p6yuxc45.tar.gz',
              id: 323,
              failed_timestamp: null,
              pending: false,
              export_from_prior_server: false,
            },
          ],
          msg: '',
          result: 'success',
        },
      },
    ),
  ]),
  exportRealmBody: t.Object({
    export_type: t.Optional(
      t.UnionEnum(['public', 'full_with_consent', 'full_without_consent'], {
        example: 'full_with_consent',
        description:
          'Whether the data export should be public, full with consent,\nor full without consent.\n\n- `public` = Public data only export.\n- `full_with_consent` = Public and private data export (with consent), which includes\n  private data for users who have granted consent.\n- `full_without_consent` = All public and private data export, which includes private data for\n  all users. This option requires the organization to have\n  the `owner_full_content_access` feature enabled.\n\nIf not specified, defaults to `public`.\n\n**Changes**: Zulip 12.0 (feature level 449) changed the type of\nthis field from int to string with `1` being replaced by `public` and\n`2` being replaced by `full_with_consent`. The option `full_without_consent`\nwas added for full exports without member consent.\n\nNew in Zulip 10.0 (feature level 304). Previously,\nall export requests were public data exports.\n',
        default: 'public',
      }),
    ),
  }),
  exportRealmResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The ID of the data export created.\n\n**Changes**: New in Zulip 7.0 (feature level 182).\n',
          }),
        ),
      },
      { additionalProperties: false, example: { id: 1, result: 'success', msg: '' } },
    ),
  ]),
  exportRealmResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  getRealmExportConsentsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        export_consents: t.Optional(
          t.Array(
            t.Object(
              {
                user_id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'The user ID.\n' }),
                ),
                consented: t.Optional(
                  t.Boolean({
                    description: 'Whether the user has consented for their private data export.\n',
                  }),
                ),
                email_address_visibility: t.Optional(EmailAddressVisibilitySchema),
              },
              { additionalProperties: false },
            ),
            {
              description:
                'An array of objects where each object contains a user ID, whether the\nuser has consented for their private data to be exported, and their\nemail visibility policy.\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          export_consents: [
            { user_id: 11, consented: true, email_address_visibility: 1 },
            { user_id: 6, consented: false, email_address_visibility: 2 },
          ],
          msg: '',
          result: 'success',
        },
      },
    ),
  ]),
} as const

export type ExportModel = { [k in keyof typeof ExportModel]: UnwrapSchema<(typeof ExportModel)[k]> }
