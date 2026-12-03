import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bundlesHandler = new Hono()
  .get(
    '/bundles',
    sValidator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bundles',
    sValidator(
      'form',
      z.object({
        clickwrap_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'ID of the clickwrap to use with this bundle.', examples: [1] })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description: 'Bundle code.  This code forms the end part of the Public URL.',
            examples: ['abc123'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Public description',
            examples: ['The public description of the bundle.'],
          })
          .exactOptional(),
        dont_separate_submissions_by_folder: z
          .stringbool()
          .meta({
            description:
              'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
            examples: [true],
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Bundle expiration date/time', examples: ['2000-01-01T01:00:00Z'] })
          .exactOptional(),
        form_field_set_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of Form Field Set to use with this bundle' })
          .exactOptional(),
        inbox_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'ID of the associated inbox, if available.', examples: [1] })
          .exactOptional(),
        max_uses: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximum number of times bundle can be accessed', examples: [1] })
          .exactOptional(),
        note: z
          .string()
          .meta({
            description: 'Bundle internal note',
            examples: ['The internal note on the bundle.'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password for this bundle.', examples: ['Password'] })
          .exactOptional(),
        path_template: z
          .string()
          .meta({
            description:
              "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
            examples: ['{{name}}_{{ip}}'],
          })
          .exactOptional(),
        paths: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A list of paths to include in this bundle.',
            examples: [['file.txt']],
          }),
        permissions: z
          .enum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'])
          .meta({
            description: 'Permissions that apply to Folders in this Share Link.',
            examples: ['read'],
          })
          .exactOptional(),
        preview_only: z
          .stringbool()
          .meta({ description: 'Restrict users to previewing files only?' })
          .exactOptional(),
        require_registration: z
          .stringbool()
          .meta({
            description:
              "Show a registration page that captures the downloader's name and email address?",
          })
          .exactOptional(),
        require_share_recipient: z
          .stringbool()
          .meta({
            description:
              'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
          })
          .exactOptional(),
        send_email_receipt_to_uploader: z
          .stringbool()
          .meta({
            description: 'Send delivery receipt to the uploader. Note: For writable share only',
            examples: [true],
          })
          .exactOptional(),
        skip_company: z
          .stringbool()
          .meta({
            description: 'BundleRegistrations can be saved without providing company?',
            examples: [true],
          })
          .exactOptional(),
        skip_email: z
          .stringbool()
          .meta({
            description: 'BundleRegistrations can be saved without providing email?',
            examples: [true],
          })
          .exactOptional(),
        skip_name: z
          .stringbool()
          .meta({
            description: 'BundleRegistrations can be saved without providing name?',
            examples: [true],
          })
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
        watermark_attachment_file: z
          .file()
          .meta({ description: 'Preview watermark image applied to all bundle items.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bundles/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bundles/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bundles/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        clickwrap_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'ID of the clickwrap to use with this bundle.', examples: [1] })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description: 'Bundle code.  This code forms the end part of the Public URL.',
            examples: ['abc123'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Public description',
            examples: ['The public description of the bundle.'],
          })
          .exactOptional(),
        dont_separate_submissions_by_folder: z
          .stringbool()
          .meta({
            description:
              'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
            examples: [true],
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Bundle expiration date/time', examples: ['2000-01-01T01:00:00Z'] })
          .exactOptional(),
        form_field_set_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of Form Field Set to use with this bundle' })
          .exactOptional(),
        inbox_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'ID of the associated inbox, if available.', examples: [1] })
          .exactOptional(),
        max_uses: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Maximum number of times bundle can be accessed', examples: [1] })
          .exactOptional(),
        note: z
          .string()
          .meta({
            description: 'Bundle internal note',
            examples: ['The internal note on the bundle.'],
          })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password for this bundle.', examples: ['Password'] })
          .exactOptional(),
        path_template: z
          .string()
          .meta({
            description:
              "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
            examples: ['{{name}}_{{ip}}'],
          })
          .exactOptional(),
        paths: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A list of paths to include in this bundle.',
            examples: [['file.txt']],
          })
          .exactOptional(),
        permissions: z
          .enum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'])
          .meta({
            description: 'Permissions that apply to Folders in this Share Link.',
            examples: ['read'],
          })
          .exactOptional(),
        preview_only: z
          .stringbool()
          .meta({ description: 'Restrict users to previewing files only?' })
          .exactOptional(),
        require_registration: z
          .stringbool()
          .meta({
            description:
              "Show a registration page that captures the downloader's name and email address?",
          })
          .exactOptional(),
        require_share_recipient: z
          .stringbool()
          .meta({
            description:
              'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
          })
          .exactOptional(),
        send_email_receipt_to_uploader: z
          .stringbool()
          .meta({
            description: 'Send delivery receipt to the uploader. Note: For writable share only',
            examples: [true],
          })
          .exactOptional(),
        skip_company: z
          .stringbool()
          .meta({
            description: 'BundleRegistrations can be saved without providing company?',
            examples: [true],
          })
          .exactOptional(),
        skip_email: z
          .stringbool()
          .meta({
            description: 'BundleRegistrations can be saved without providing email?',
            examples: [true],
          })
          .exactOptional(),
        skip_name: z
          .stringbool()
          .meta({
            description: 'BundleRegistrations can be saved without providing name?',
            examples: [true],
          })
          .exactOptional(),
        watermark_attachment_delete: z
          .stringbool()
          .meta({ description: 'If true, will delete the file stored in watermark_attachment' })
          .exactOptional(),
        watermark_attachment_file: z
          .file()
          .meta({ description: 'Preview watermark image applied to all bundle items.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bundles/:id/share',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        note: z
          .string()
          .meta({ description: 'Note to include in email.', examples: ['Just a note.'] })
          .exactOptional(),
        recipients: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.object({})),
          )
          .meta({
            description:
              'A list of recipients to share this bundle with. Required unless `to` is used.',
            examples: [[{ company: 'Acme Ltd', name: 'John Doe', recipient: 'johndoe@gmail.com' }]],
          })
          .exactOptional(),
        to: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A list of email addresses to share this bundle with. Required unless `recipients` is used.',
            examples: [['johndoe@gmail.com']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
