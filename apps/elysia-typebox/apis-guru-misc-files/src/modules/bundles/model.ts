import { t, type UnwrapSchema } from 'elysia'
import { BundleEntitySchema } from '../../components/schemas'

export const BundlesModel = {
  GetBundlesQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
  }),
  GetBundlesResponse200: t.Array(BundleEntitySchema),
  PostBundlesBody: t.Form({
    clickwrap_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the clickwrap to use with this bundle.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'abc123',
        description: 'Bundle code.  This code forms the end part of the Public URL.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'The public description of the bundle.',
        description: 'Public description',
      }),
    ),
    dont_separate_submissions_by_folder: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Bundle expiration date/time' }),
    ),
    form_field_set_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of Form Field Set to use with this bundle',
      }),
    ),
    inbox_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the associated inbox, if available.',
      }),
    ),
    max_uses: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Maximum number of times bundle can be accessed',
      }),
    ),
    note: t.Optional(
      t.String({
        example: 'The internal note on the bundle.',
        description: 'Bundle internal note',
      }),
    ),
    password: t.Optional(
      t.String({ example: 'Password', description: 'Password for this bundle.' }),
    ),
    path_template: t.Optional(
      t.String({
        example: '{{name}}_{{ip}}',
        description:
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
      }),
    ),
    paths: t.ArrayQuery(t.String(), {
      example: ['file.txt'],
      description: 'A list of paths to include in this bundle.',
    }),
    permissions: t.Optional(
      t.UnionEnum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'], {
        example: 'read',
        description: 'Permissions that apply to Folders in this Share Link.',
        default: undefined,
      }),
    ),
    preview_only: t.Optional(
      t.BooleanString({ description: 'Restrict users to previewing files only?' }),
    ),
    require_registration: t.Optional(
      t.BooleanString({
        description:
          "Show a registration page that captures the downloader's name and email address?",
      }),
    ),
    require_share_recipient: t.Optional(
      t.BooleanString({
        description:
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
      }),
    ),
    send_email_receipt_to_uploader: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Send delivery receipt to the uploader. Note: For writable share only',
      }),
    ),
    skip_company: t.Optional(
      t.BooleanString({
        example: true,
        description: 'BundleRegistrations can be saved without providing company?',
      }),
    ),
    skip_email: t.Optional(
      t.BooleanString({
        example: true,
        description: 'BundleRegistrations can be saved without providing email?',
      }),
    ),
    skip_name: t.Optional(
      t.BooleanString({
        example: true,
        description: 'BundleRegistrations can be saved without providing name?',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
    watermark_attachment_file: t.Optional(
      t.File({ description: 'Preview watermark image applied to all bundle items.' }),
    ),
  }),
  GetBundlesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteBundlesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchBundlesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchBundlesIdBody: t.Form({
    clickwrap_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the clickwrap to use with this bundle.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'abc123',
        description: 'Bundle code.  This code forms the end part of the Public URL.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'The public description of the bundle.',
        description: 'Public description',
      }),
    ),
    dont_separate_submissions_by_folder: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Bundle expiration date/time' }),
    ),
    form_field_set_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of Form Field Set to use with this bundle',
      }),
    ),
    inbox_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the associated inbox, if available.',
      }),
    ),
    max_uses: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Maximum number of times bundle can be accessed',
      }),
    ),
    note: t.Optional(
      t.String({
        example: 'The internal note on the bundle.',
        description: 'Bundle internal note',
      }),
    ),
    password: t.Optional(
      t.String({ example: 'Password', description: 'Password for this bundle.' }),
    ),
    path_template: t.Optional(
      t.String({
        example: '{{name}}_{{ip}}',
        description:
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
      }),
    ),
    paths: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['file.txt'],
        description: 'A list of paths to include in this bundle.',
      }),
    ),
    permissions: t.Optional(
      t.UnionEnum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'], {
        example: 'read',
        description: 'Permissions that apply to Folders in this Share Link.',
        default: undefined,
      }),
    ),
    preview_only: t.Optional(
      t.BooleanString({ description: 'Restrict users to previewing files only?' }),
    ),
    require_registration: t.Optional(
      t.BooleanString({
        description:
          "Show a registration page that captures the downloader's name and email address?",
      }),
    ),
    require_share_recipient: t.Optional(
      t.BooleanString({
        description:
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
      }),
    ),
    send_email_receipt_to_uploader: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Send delivery receipt to the uploader. Note: For writable share only',
      }),
    ),
    skip_company: t.Optional(
      t.BooleanString({
        example: true,
        description: 'BundleRegistrations can be saved without providing company?',
      }),
    ),
    skip_email: t.Optional(
      t.BooleanString({
        example: true,
        description: 'BundleRegistrations can be saved without providing email?',
      }),
    ),
    skip_name: t.Optional(
      t.BooleanString({
        example: true,
        description: 'BundleRegistrations can be saved without providing name?',
      }),
    ),
    watermark_attachment_delete: t.Optional(
      t.BooleanString({
        description: 'If true, will delete the file stored in watermark_attachment',
      }),
    ),
    watermark_attachment_file: t.Optional(
      t.File({ description: 'Preview watermark image applied to all bundle items.' }),
    ),
  }),
  PostBundlesIdShareParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostBundlesIdShareBody: t.Form({
    note: t.Optional(
      t.String({ example: 'Just a note.', description: 'Note to include in email.' }),
    ),
    recipients: t.Optional(
      t.ArrayQuery(t.Form({}), {
        example: [{ company: 'Acme Ltd', name: 'John Doe', recipient: 'johndoe@gmail.com' }],
        description:
          'A list of recipients to share this bundle with. Required unless `to` is used.',
      }),
    ),
    to: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['johndoe@gmail.com'],
        description:
          'A list of email addresses to share this bundle with. Required unless `recipients` is used.',
      }),
    ),
  }),
} as const

export type BundlesModel = {
  [k in keyof typeof BundlesModel]: UnwrapSchema<(typeof BundlesModel)[k]>
}
