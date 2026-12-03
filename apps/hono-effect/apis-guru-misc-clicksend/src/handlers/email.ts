import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const emailHandler = new Hono()
  .put(
    '/email/address-verify/:email_address_id/send',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/address-verify/:email_address_id/verify/:activation_token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          activation_token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/addresses', (c) => { throw new Error('Not implemented') })
  .post(
    '/email/addresses',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Body: Schema.optionalKey(
            Schema.String.annotate({
              description: '{\n    "email_address" : "test222@user.com"\n}',
            }),
          ),
          email_address: Schema.String.annotate({ description: 'Your email.' }),
        }).annotate({ jsonSchemaExamples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/addresses/:email_address_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/history', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/history/export?filename=:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/email/master-templates', (c) => { throw new Error('Not implemented') })
  .get('/email/master-templates-categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/email/master-templates-categories/:category_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ category_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories/:category_id/master-templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ category_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates/:template_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/price',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.Array(Schema.Unknown).annotate({
            description: 'The attachments of the email. See sample request for more details.',
          }),
          bcc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The bcc of the email. See sample request for more details.',
            }),
          ),
          body: Schema.String.annotate({ description: 'The content of the email.' }),
          cc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The cc of the email. See sample request for more details.',
            }),
          ),
          'from.email_address_id': Schema.Number.annotate({
            description: "The sender's email address id.",
          }),
          'from.name': Schema.optionalKey(
            Schema.String.annotate({ description: "The sender's name." }),
          ),
          subject: Schema.String.annotate({ description: 'The subject of the email.' }),
          to: Schema.Array(Schema.Unknown).annotate({
            description: 'The recipients of the email. See sample request for more details.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
        }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/send',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ description: 'The attachments of the email.' }),
          ),
          bcc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The bcc of the email. Follows the same structure as `to`.',
            }),
          ),
          body: Schema.String.annotate({ description: 'The content of the email.' }),
          cc: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'The cc of the email. Follows the same structure as `to`.',
            }),
          ),
          'from.email_address_id': Schema.Number.annotate({
            description: "The sender's email address ID.",
          }),
          'from.name': Schema.optionalKey(
            Schema.String.annotate({ description: "The sender's name." }),
          ),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          to: Schema.Array(Schema.Unknown).annotate({
            description: 'The recipients of the email.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id_master: Schema.Number.annotate({
            description: 'The ID of the master template you want to base on.',
          }),
          template_name: Schema.String.annotate({
            description: 'The intended name for the new template.',
          }),
        }).annotate({ jsonSchemaExamples: [{ template_id_master: 57, template_name: 'Minions' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/templates-images/:template_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.optionalKey(
            Schema.String.annotate({ description: 'Uploads your selected image file.' }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Uploads the image from the supplied URL.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/templates/:template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email/templates/:template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'Your template body.' }),
          template_name: Schema.String.annotate({
            description: 'The intended name for the new template.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/templates/:template_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
