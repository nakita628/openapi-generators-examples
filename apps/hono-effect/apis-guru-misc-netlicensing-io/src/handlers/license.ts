import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const licenseHandler = new Hono()
  .get('/license', (c) => { throw new Error('Not implemented') })
  .post(
    '/license',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
              }),
          ),
          licenseTemplateNumber: Schema.String,
          licenseeNumber: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
            }),
          ),
          number: Schema.optionalKey(Schema.String),
          parentfeature: Schema.optionalKey(
            Schema.String.annotate({
              description: "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model",
            }),
          ),
          price: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'Price for the License. If >0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
              }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
          ),
          timeVolume: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
          ),
          timeVolumePeriod: Schema.optionalKey(
            Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
          ),
          usedQuantity: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/license/:licenseNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license/:licenseNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
            }),
          ),
          hidden: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  "If set to 'true', this License is not shown in NetLicensing Shop as purchased License. Set from License Template on creation, if not specified explicitly",
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
            }),
          ),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
            }),
          ),
          parentfeature: Schema.optionalKey(Schema.String),
          price: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({
                description:
                  'Price for the License. If > 0, it must always be accompanied by the currency specification. Read-only, set from License Template on creation',
              }),
          ),
          quantity: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: "For 'TIMEVOLUME' License type" }),
          ),
          timeVolume: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
          ),
          timeVolumePeriod: Schema.optionalKey(
            Schema.String.annotate({ description: "For 'TIMEVOLUME' License Type." }),
          ),
          usedQuantity: Schema.optionalKey(
            Schema.String.annotate({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/license/:licenseNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ licenseNumber: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
