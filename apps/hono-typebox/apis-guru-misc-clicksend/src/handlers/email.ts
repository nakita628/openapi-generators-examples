import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const emailHandler = new Hono()
  .put(
    '/email/address-verify/:email_address_id/send',
    tbValidator(
      'param',
      Type.Object({
        email_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/address-verify/:email_address_id/verify/:activation_token',
    tbValidator(
      'param',
      Type.Object({
        email_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        activation_token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/addresses',
    tbValidator(
      'json',
      Type.Object(
        {
          Body: Type.Optional(
            Type.String({ description: '{\n    "email_address" : "test222@user.com"\n}' }),
          ),
          email_address: Type.String({ description: 'Your email.' }),
        },
        { examples: [{ Body: '', email_address: 'johndoe1@user.com' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/addresses/:email_address_id',
    tbValidator(
      'param',
      Type.Object({
        email_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/addresses/:email_address_id',
    tbValidator(
      'param',
      Type.Object({
        email_address_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/history/export?filename=:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/master-templates', (c) => { throw new Error('Not implemented') })
  .get('/email/master-templates-categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/master-templates-categories/:category_id',
    tbValidator('param', Type.Object({ category_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories/:category_id/master-templates',
    tbValidator('param', Type.Object({ category_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/price',
    tbValidator(
      'json',
      Type.Object(
        {
          attachments: Type.Array(Type.Any(), {
            description: 'The attachments of the email. See sample request for more details.',
          }),
          bcc: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'The bcc of the email. See sample request for more details.',
            }),
          ),
          body: Type.String({ description: 'The content of the email.' }),
          cc: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'The cc of the email. See sample request for more details.',
            }),
          ),
          'from.email_address_id': Type.Number({ description: "The sender's email address id." }),
          'from.name': Type.Optional(Type.String({ description: "The sender's name." })),
          subject: Type.String({ description: 'The subject of the email.' }),
          to: Type.Array(Type.Any(), {
            description: 'The recipients of the email. See sample request for more details.',
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/receipts',
    tbValidator(
      'json',
      Type.Object(
        {
          url: Type.String({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        },
        { examples: [{ url: 'http://yourdomain.com' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/send',
    tbValidator(
      'json',
      Type.Object(
        {
          attachments: Type.Optional(
            Type.Array(Type.Any(), { description: 'The attachments of the email.' }),
          ),
          bcc: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'The bcc of the email. Follows the same structure as `to`.',
            }),
          ),
          body: Type.String({ description: 'The content of the email.' }),
          cc: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'The cc of the email. Follows the same structure as `to`.',
            }),
          ),
          'from.email_address_id': Type.Number({ description: "The sender's email address ID." }),
          'from.name': Type.Optional(Type.String({ description: "The sender's name." })),
          schedule: Type.Optional(
            Type.Number({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          to: Type.Array(Type.Any(), { description: 'The recipients of the email.' }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/templates',
    tbValidator(
      'json',
      Type.Object(
        {
          template_id_master: Type.Number({
            description: 'The ID of the master template you want to base on.',
          }),
          template_name: Type.String({ description: 'The intended name for the new template.' }),
        },
        { examples: [{ template_id_master: 57, template_name: 'Minions' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/templates-images/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          image: Type.Optional(Type.String({ description: 'Uploads your selected image file.' })),
          url: Type.Optional(
            Type.String({ description: 'Uploads the image from the supplied URL.' }),
          ),
        },
        { examples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        body: Type.String({ description: 'Your template body.' }),
        template_name: Type.String({ description: 'The intended name for the new template.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/templates/:template_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
