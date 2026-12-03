import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateMessageResponseSchema,
  CurrencySchema,
  DeleteMessageResponseSchema,
  GetMessageResponseSchema,
  GetMessagesResponseSchema,
  UpdateMessageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const smsRouter = t.router({
  getSmsMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmsMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({
            description: 'The message text.',
            jsonSchemaExamples: ['Hi! How are you doing?'],
          }),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the object was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who created the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals([
              'inbound',
              'outbound-api',
              'outbound-call',
              'outbound-reply',
              'unknown',
            ]).annotate({
              description: 'The direction of the message.',
              jsonSchemaExamples: ['outbound-api'],
              readOnly: true,
            }),
          ),
          error: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The error_code provides more information about the failure. If the message was successful, this value is null',
                  jsonSchemaExamples: ['X1'],
                  readOnly: true,
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Something went wrong'],
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'The error returned if your message status is failed or undelivered.',
              jsonSchemaExamples: [{ code: 'X1', message: 'Something went wrong' }],
              readOnly: true,
            }),
          ),
          from: Schema.String.annotate({
            description: 'The phone number that initiated the message.',
            jsonSchemaExamples: ['+15017122661'],
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for an object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          messaging_service_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          number_of_media_files: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of media files associated with the message.',
              jsonSchemaExamples: [1],
              readOnly: true,
            }),
          ),
          number_of_units: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
              jsonSchemaExamples: [1],
              readOnly: true,
            }),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              currency: Schema.optionalKey(CurrencySchema),
              per_unit: Schema.optionalKey(
                Schema.String.annotate({
                  description: '',
                  jsonSchemaExamples: ['0.01'],
                  readOnly: true,
                }),
              ),
              total_amount: Schema.optionalKey(
                Schema.String.annotate({
                  description: '',
                  jsonSchemaExamples: ['0.01'],
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'Price of the message.',
              jsonSchemaExamples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
              readOnly: true,
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A client reference.',
              jsonSchemaExamples: ['CUST001'],
            }),
          ),
          scheduled_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The scheduled date and time of the message.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          sent_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time that the message was sent',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'accepted',
              'scheduled',
              'canceled',
              'queued',
              'sending',
              'sent',
              'failed',
              'delivered',
              'undelivered',
              'receiving',
              'received',
              'read',
            ]).annotate({
              description: 'Status of the delivery of the message.',
              jsonSchemaExamples: ['sent'],
              readOnly: true,
            }),
          ),
          subject: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Picture'] })),
          to: Schema.String.annotate({
            description: 'The phone number that received the message.',
            jsonSchemaExamples: ['+15017122662'],
          }),
          type: Schema.optionalKey(
            Schema.Literals(['sms', 'mms']).annotate({
              description: 'Set to sms for SMS messages and mms for MMS messages.',
              jsonSchemaExamples: ['sms'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the object was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who last updated the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          webhook_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Define a webhook to receive delivery notifications.',
              jsonSchemaExamples: [
                'https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmsMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMessageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmsMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSmsMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1600, {
              expected: 'a string of at most 1600 characters',
            }),
          ).annotate({
            description: 'The message text.',
            jsonSchemaExamples: ['Hi! How are you doing?'],
          }),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time when the object was created.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who created the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          direction: Schema.optionalKey(
            Schema.Literals([
              'inbound',
              'outbound-api',
              'outbound-call',
              'outbound-reply',
              'unknown',
            ]).annotate({
              description: 'The direction of the message.',
              jsonSchemaExamples: ['outbound-api'],
              readOnly: true,
            }),
          ),
          error: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The error_code provides more information about the failure. If the message was successful, this value is null',
                  jsonSchemaExamples: ['X1'],
                  readOnly: true,
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['Something went wrong'],
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'The error returned if your message status is failed or undelivered.',
              jsonSchemaExamples: [{ code: 'X1', message: 'Something went wrong' }],
              readOnly: true,
            }),
          ),
          from: Schema.String.annotate({
            description: 'The phone number that initiated the message.',
            jsonSchemaExamples: ['+15017122661'],
          }),
          messaging_service_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          number_of_media_files: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of media files associated with the message.',
              jsonSchemaExamples: [1],
              readOnly: true,
            }),
          ),
          number_of_units: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
              jsonSchemaExamples: [1],
              readOnly: true,
            }),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              currency: Schema.optionalKey(CurrencySchema),
              per_unit: Schema.optionalKey(
                Schema.String.annotate({
                  description: '',
                  jsonSchemaExamples: ['0.01'],
                  readOnly: true,
                }),
              ),
              total_amount: Schema.optionalKey(
                Schema.String.annotate({
                  description: '',
                  jsonSchemaExamples: ['0.01'],
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'Price of the message.',
              jsonSchemaExamples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
              readOnly: true,
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A client reference.',
              jsonSchemaExamples: ['CUST001'],
            }),
          ),
          scheduled_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The scheduled date and time of the message.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          sent_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date and time that the message was sent',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'accepted',
              'scheduled',
              'canceled',
              'queued',
              'sending',
              'sent',
              'failed',
              'delivered',
              'undelivered',
              'receiving',
              'received',
              'read',
            ]).annotate({
              description: 'Status of the delivery of the message.',
              jsonSchemaExamples: ['sent'],
              readOnly: true,
            }),
          ),
          subject: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Picture'] })),
          to: Schema.String.annotate({
            description: 'The phone number that received the message.',
            jsonSchemaExamples: ['+15017122662'],
          }),
          type: Schema.optionalKey(
            Schema.Literals(['sms', 'mms']).annotate({
              description: 'Set to sms for SMS messages and mms for MMS messages.',
              jsonSchemaExamples: ['sms'],
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'The date and time when the object was last updated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
              readOnly: true,
            }),
          ),
          updated_by: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The user who last updated the object.',
              jsonSchemaExamples: ['12345'],
              readOnly: true,
            }),
          ),
          webhook_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Define a webhook to receive delivery notifications.',
              jsonSchemaExamples: [
                'https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
