import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const licenseeHandler = new Hono()
  .get('/licensee', (c) => { throw new Error('Not implemented') })
  .post(
    '/licensee',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.String.check(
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
                "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
            }),
          markedForTransfer: Schema.optionalKey(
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
              .annotate({ description: 'Mark Licensee for transfer.' }),
          ),
          name: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
            }),
          ),
          productNumber: Schema.String.annotate({
            description: "'productNumber' to assign new Licensee object",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensee/:licenseeNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active: Schema.optionalKey(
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
                  "If set to 'false', the Licensee is disabled. Licensee can not obtain new Licenses, and validation is disabled",
              }),
          ),
          markedForTransfer: Schema.optionalKey(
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
              .annotate({ description: 'Mark Licensee for transfer.' }),
          ),
          name: Schema.optionalKey(Schema.String),
          number: Schema.optionalKey(
            Schema.String.annotate({ description: 'New Licensee number (update).' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensee/:licenseeNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forceCascade: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/transfer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceLicenseeNumber: Schema.String.annotate({
            description: 'Licensee number which Licenses to be transferred',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ licenseeNumber: Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['checkOut', 'checkIn']).annotate({
              description:
                "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
            }),
          ),
          licenseeName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
            }),
          ),
          nodeSecret: Schema.optionalKey(
            Schema.String.annotate({
              description: "'Node-Locked' licensing model: specifies unique secret",
            }),
          ),
          productModuleNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: "'Node-Locked' licensing model: product module number",
            }),
          ),
          productNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
            }),
          ),
          sessionId: Schema.optionalKey(
            Schema.String.annotate({
              description: "'Floating' licensing model: specifies unique session identifier",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
