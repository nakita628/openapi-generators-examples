import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const ecommerceHandler = new Hono()
  .post('/ecommerce/activate', (c) => { throw new Error('Not implemented') })
  .get(
    '/ecommerce/attribution/metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          periodFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-01-02T00:00:00Z'] }),
          ),
          periodTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-01-03T00:00:00Z'] }),
          ),
          'emailCampaignId[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['sale'] })),
              ),
            ),
          ),
          'smsCampaignId[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'automationWorkflowEmailId[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'automationWorkflowSmsId[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/metrics/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversionSource: Schema.Literals([
            'email_campaign',
            'sms_campaign',
            'automation_workflow_email',
            'automation_workflow_sms',
          ]),
          conversionSourceId: Schema.String.annotate({ jsonSchemaExamples: ['sale'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecommerce/attribution/products/:conversionSource/:conversionSourceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversionSource: Schema.Literals([
            'email_campaign',
            'sms_campaign',
            'automation_workflow_email',
            'automation_workflow_sms',
          ]),
          conversionSourceId: Schema.String.annotate({ jsonSchemaExamples: ['sale'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ecommerce/config/displayCurrency', (c) => { throw new Error('Not implemented') })
  .post(
    '/ecommerce/config/displayCurrency',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'ISO 4217 compliant display currency code',
            jsonSchemaExamples: ['EUR'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
