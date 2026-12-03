import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const emailCampaignsHandler = new Hono()
  .get('/email-campaigns', (c) => { throw new Error('Not implemented') })
  .post(
    '/email-campaigns/price',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_email_address_id: Schema.Number.annotate({
            description: 'The allowed email address id.',
          }),
          from_name: Schema.String.annotate({
            description: 'The name that will appear on the email.',
          }),
          list_id: Schema.Number.annotate({ description: 'The list id you want to access.' }),
          name: Schema.String.annotate({ description: 'The name of the sender.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Schema.String.annotate({ description: 'The subject of the email campaign.' }),
          template_id: Schema.Number.annotate({ description: 'The template id you want to use.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-campaigns/send',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_email_address_id: Schema.Number.annotate({
            description: 'The allowed email address id.',
          }),
          from_name: Schema.String.annotate({
            description: 'The name that will appear on the email.',
          }),
          list_id: Schema.Number.annotate({ description: 'The list id you want to access.' }),
          name: Schema.String.annotate({ description: 'The name of the sender.' }),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Schema.String.annotate({ description: 'The subject of the email campaign.' }),
          template_id: Schema.Number.annotate({ description: 'The template id you want to use.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-campaigns/:campaign_id/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String.check(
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
  .get(
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_campaign_id: Schema.String.check(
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
    '/email-campaigns/:email_campaign_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_campaign_id: Schema.String.check(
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
          from_email_address_id: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The allowed email address id.' }),
          ),
          from_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name that will appear on the email.' }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The list id you want to access.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the sender.' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subject of the email campaign.' }),
          ),
          template_id: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The template id you want to use.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email-campaigns/:email_campaign_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_campaign_id: Schema.String.check(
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
