import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = {
  list_filesQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    'created_at.after': t.Optional(
      t.Date({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.before': t.Optional(
      t.Date({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_after': t.Optional(
      t.Date({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_before': t.Optional(
      t.Date({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'purpose.in': t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'check_image_front',
            'check_image_back',
            'form_1099_int',
            'form_ss_4',
            'identity_document',
            'increase_statement',
            'other',
            'trust_formation_document',
            'digital_wallet_artwork',
            'digital_wallet_app_icon',
            'entity_supplemental_document',
          ],
          { default: undefined },
        ),
        {
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        },
      ),
    ),
  }),
  create_a_fileBody: t.Form(
    {
      description: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 200,
          description: 'The description you choose to give the File.',
        }),
      ),
      file: t.File({
        description:
          'The file contents. This should follow the specifications of [RFC 7578](https://datatracker.ietf.org/doc/html/rfc7578) which defines file transfers for the multipart/form-data protocol.',
      }),
      purpose: t.UnionEnum(
        [
          'check_image_front',
          'check_image_back',
          'form_ss_4',
          'identity_document',
          'other',
          'trust_formation_document',
          'digital_wallet_artwork',
          'digital_wallet_app_icon',
          'entity_supplemental_document',
        ],
        {
          description: "What the File will be used for in Increase's systems.",
          default: undefined,
        },
      ),
    },
    { example: { file: '"@tax_form.pdf"', purpose: 'check_image_front' } },
  ),
  retrieve_a_fileParams: t.Object({
    file_id: t.String({ description: 'The identifier of the File.' }),
  }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
