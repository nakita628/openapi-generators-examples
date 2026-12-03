import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const emailHandler = new Hono()
  .put(
    '/email/address-verify/:email_address_id/send',
    sValidator(
      'param',
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/address-verify/:email_address_id/verify/:activation_token',
    sValidator(
      'param',
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        activation_token: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/addresses',
    sValidator(
      'json',
      v.pipe(
        v.object({
          Body: v.optional(
            v.pipe(v.string(), v.description('{\n    "email_address" : "test222@user.com"\n}')),
          ),
          email_address: v.pipe(v.string(), v.description('Your email.')),
        }),
        v.metadata({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      v.object({
        email_address_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/history/export?filename=:filename',
    sValidator('param', v.object({ filename: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/master-templates', (c) => { throw new Error('Not implemented') })
  .get('/email/master-templates-categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/master-templates-categories/:category_id',
    sValidator('param', v.object({ category_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories/:category_id/master-templates',
    sValidator('param', v.object({ category_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/price',
    sValidator(
      'json',
      v.pipe(
        v.object({
          attachments: v.pipe(
            v.array(v.any()),
            v.description('The attachments of the email. See sample request for more details.'),
          ),
          bcc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The bcc of the email. See sample request for more details.'),
            ),
          ),
          body: v.pipe(v.string(), v.description('The content of the email.')),
          cc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The cc of the email. See sample request for more details.'),
            ),
          ),
          'from.email_address_id': v.pipe(
            v.number(),
            v.description("The sender's email address id."),
          ),
          'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
          subject: v.pipe(v.string(), v.description('The subject of the email.')),
          to: v.pipe(
            v.array(v.any()),
            v.description('The recipients of the email. See sample request for more details.'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/receipts',
    sValidator(
      'json',
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/send',
    sValidator(
      'json',
      v.pipe(
        v.object({
          attachments: v.optional(
            v.pipe(v.array(v.any()), v.description('The attachments of the email.')),
          ),
          bcc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The bcc of the email. Follows the same structure as `to`.'),
            ),
          ),
          body: v.pipe(v.string(), v.description('The content of the email.')),
          cc: v.optional(
            v.pipe(
              v.array(v.any()),
              v.description('The cc of the email. Follows the same structure as `to`.'),
            ),
          ),
          'from.email_address_id': v.pipe(
            v.number(),
            v.description("The sender's email address ID."),
          ),
          'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          to: v.pipe(v.array(v.any()), v.description('The recipients of the email.')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/templates',
    sValidator(
      'json',
      v.pipe(
        v.object({
          template_id_master: v.pipe(
            v.number(),
            v.description('The ID of the master template you want to base on.'),
          ),
          template_name: v.pipe(
            v.string(),
            v.description('The intended name for the new template.'),
          ),
        }),
        v.metadata({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/templates-images/:template_id',
    sValidator('param', v.object({ template_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            image: v.pipe(v.string(), v.description('Uploads your selected image file.')),
            url: v.pipe(v.string(), v.description('Uploads the image from the supplied URL.')),
          }),
        ),
        v.metadata({ examples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/templates/:template_id',
    sValidator(
      'param',
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/templates/:template_id',
    sValidator(
      'param',
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        body: v.pipe(v.string(), v.description('Your template body.')),
        template_name: v.pipe(v.string(), v.description('The intended name for the new template.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/templates/:template_id',
    sValidator(
      'param',
      v.object({
        template_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
