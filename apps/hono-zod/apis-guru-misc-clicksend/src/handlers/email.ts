import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const emailHandler = new Hono()
  .put(
    '/email/address-verify/:email_address_id/send',
    sValidator(
      'param',
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/address-verify/:email_address_id/verify/:activation_token',
    sValidator(
      'param',
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        activation_token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/addresses',
    sValidator(
      'json',
      z
        .object({
          Body: z
            .string()
            .meta({ description: '{\n    "email_address" : "test222@user.com"\n}' })
            .exactOptional(),
          email_address: z.string().meta({ description: 'Your email.' }),
        })
        .meta({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      z.object({
        email_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/history/export?filename=:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/master-templates', (c) => { throw new Error('Not implemented') })
  .get('/email/master-templates-categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/master-templates-categories/:category_id',
    sValidator('param', z.object({ category_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories/:category_id/master-templates',
    sValidator('param', z.object({ category_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/price',
    sValidator(
      'json',
      z
        .object({
          attachments: z
            .array(z.any())
            .meta({
              description: 'The attachments of the email. See sample request for more details.',
            }),
          bcc: z
            .array(z.any())
            .meta({ description: 'The bcc of the email. See sample request for more details.' })
            .exactOptional(),
          body: z.string().meta({ description: 'The content of the email.' }),
          cc: z
            .array(z.any())
            .meta({ description: 'The cc of the email. See sample request for more details.' })
            .exactOptional(),
          'from.email_address_id': z
            .number()
            .meta({ description: "The sender's email address id." }),
          'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
          subject: z.string().meta({ description: 'The subject of the email.' }),
          to: z
            .array(z.any())
            .meta({
              description: 'The recipients of the email. See sample request for more details.',
            }),
        })
        .meta({
          examples: [
            {
              attachments: [
                {
                  content: '<string>',
                  content_id: '<string>',
                  disposition: '<string>',
                  filename: '<string>',
                  type: '<string>',
                },
              ],
              bcc: [{ email: '<string>', name: '<string>' }],
              body: '<string>|required',
              cc: [{ email: '<string>', name: '<string>' }],
              from: { email_address_id: '<integer>|required', name: '<string>' },
              schedule: '<integer>',
              subject: '<string>|required',
              to: [{ email: '<string>|required', name: '<string>' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/receipts',
    sValidator(
      'json',
      z
        .object({
          url: z
            .string()
            .meta({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
        })
        .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/send',
    sValidator(
      'json',
      z
        .object({
          attachments: z
            .array(z.any())
            .meta({ description: 'The attachments of the email.' })
            .exactOptional(),
          bcc: z
            .array(z.any())
            .meta({ description: 'The bcc of the email. Follows the same structure as `to`.' })
            .exactOptional(),
          body: z.string().meta({ description: 'The content of the email.' }),
          cc: z
            .array(z.any())
            .meta({ description: 'The cc of the email. Follows the same structure as `to`.' })
            .exactOptional(),
          'from.email_address_id': z
            .number()
            .meta({ description: "The sender's email address ID." }),
          'from.name': z.string().meta({ description: "The sender's name." }).exactOptional(),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          to: z.array(z.any()).meta({ description: 'The recipients of the email.' }),
        })
        .meta({
          examples: [
            {
              attachments: [
                {
                  content: 'ZmlsZSBjb250ZW50cw==',
                  content_id: 'text',
                  disposition: 'attachment',
                  filename: 'text.txt',
                  type: 'text/plain',
                },
              ],
              bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
              body: 'Lorem ipsum',
              cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
              from: { email_address_id: 1, name: 'Joanne Doe' },
              subject: 'Test subject',
              to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/templates',
    sValidator(
      'json',
      z
        .object({
          template_id_master: z
            .number()
            .meta({ description: 'The ID of the master template you want to base on.' }),
          template_name: z
            .string()
            .meta({ description: 'The intended name for the new template.' }),
        })
        .meta({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/templates-images/:template_id',
    sValidator('param', z.object({ template_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          image: z
            .string()
            .meta({ description: 'Uploads your selected image file.' })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'Uploads the image from the supplied URL.' })
            .exactOptional(),
        })
        .meta({ examples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/templates/:template_id',
    sValidator(
      'param',
      z.object({
        template_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/templates/:template_id',
    sValidator(
      'param',
      z.object({
        template_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        body: z.string().meta({ description: 'Your template body.' }),
        template_name: z.string().meta({ description: 'The intended name for the new template.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/templates/:template_id',
    sValidator(
      'param',
      z.object({
        template_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
