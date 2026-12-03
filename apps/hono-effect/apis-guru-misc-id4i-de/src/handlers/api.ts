import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddApiKeyPrivilegeRequestSchema,
  AddPartnerRequestSchema,
  ApiKeyChangeRequestSchema,
  ApiKeyCreationRequestSchema,
  ChangeRoleRequestSchema,
  CreateCollectionRequestSchema,
  CreateGuidRequestSchema,
  DocumentUpdateSchema,
  GuidSchema,
  GuidAliasSchema,
  GuidCollectionSchema,
  HistoryItemSchema,
  HistoryItemUpdateSchema,
  ImportGS1CodesRequestSchema,
  ListOfId4nsSchema,
  OrganizationSchema,
  OrganizationAddressSchema,
  OrganizationUpdateSchema,
  OrganizationUserInvitationListRequestSchema,
  QueueUpdateRequestSchema,
  RemoveApiKeyPrivilegeRequestSchema,
  RemovePartnerRequestSchema,
  RoutingFileRequestSchema,
  SendCustomMessageSchema,
  TransferReceiveInfoSchema,
  TransferSendInfoSchema,
  VisibilitySchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/apikeys',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys',
    sValidator('json', Schema.toStandardSchemaV1(ApiKeyCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/privileges',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4nConcerning: Schema.optionalKey(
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
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apikeys/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ApiKeyChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key/privileges',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys/:key/privileges',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddApiKeyPrivilegeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key/privileges',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RemoveApiKeyPrivilegeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListOfId4nsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apikeys/:key/privileges/:privilege/id4ns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListOfId4nsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/:organizationId/positions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/changelog/organization/:organizationId/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageMimeType: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('text/mustache')),
          ),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections',
    sValidator('json', Schema.toStandardSchemaV1(CreateCollectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/collections/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuidCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id4n/elements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          organizationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections/:id4n/elements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ListOfId4nsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id4n/elements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ListOfId4nsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/countries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/documents/:id4n/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ content: Schema.instanceOf(File).annotate({ description: 'content' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/documents/:id4n/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ content: Schema.instanceOf(File).annotate({ description: 'content' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/documents/:id4n/:organizationId/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/documents/:id4n/:organizationId/:fileName/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/guids',
    sValidator('json', Schema.toStandardSchemaV1(CreateGuidRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/guids/withoutCollection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/guids/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/guids/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GuidSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includePrivate: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          organization: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('CREATED'),
              Schema.Literal('DESTROYED'),
              Schema.Literal('RECYCLED'),
              Schema.Literal('SHIPMENT_PREPARED'),
              Schema.Literal('STORED'),
              Schema.Literal('RETRIEVED_FROM_STORAGE'),
              Schema.Literal('PACKAGED'),
              Schema.Literal('DISPATCHED'),
              Schema.Literal('RECEIVED'),
              Schema.Literal('DELIVERY_REFUSED'),
              Schema.Literal('REPROCESSING_STARTED'),
              Schema.Literal('REPROCESSING_STEP_STARTED'),
              Schema.Literal('REPROCESSING_STEP_CANCELLED'),
              Schema.Literal('REPROCESSING_STEP_FINISHED'),
              Schema.Literal('REPROCESSING_CANCELLED'),
              Schema.Literal('REPROCESSING_FINISHED'),
              Schema.Literal('DISASSEMBLED'),
              Schema.Literal('MAINTENANCE_STARTED'),
              Schema.Literal('MAINTENANCE_STEP_STARTED'),
              Schema.Literal('MAINTENANCE_STEP_CANCELLED'),
              Schema.Literal('MAINTENANCE_STEP_FINISHED'),
              Schema.Literal('MAINTENANCE_CANCELLED'),
              Schema.Literal('MAINTENANCE_FINISHED'),
              Schema.Literal('PRODUCTION_STARTED'),
              Schema.Literal('PRODUCTION_CANCELLED'),
              Schema.Literal('PRODUCTION_FINISHED'),
              Schema.Literal('PRODUCTION_STEP_STARTED'),
              Schema.Literal('PRODUCTION_STEP_CANCELLED'),
              Schema.Literal('PRODUCTION_STEP_FINISHED'),
              Schema.Literal('QUALITY_CHECK_PERFORMED'),
            ]),
          ),
          qualifier: Schema.optionalKey(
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
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/history/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(HistoryItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id4n: Schema.String, organizationId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includePrivate: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          sequenceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/history/:id4n/:organizationId/:sequenceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          sequenceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HistoryItemUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/history/:id4n/:organizationId/:sequenceId/visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          sequenceId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VisibilitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/alias',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          aliasType: Schema.Literals([
            'gtin',
            'article',
            'mapp',
            'item',
            'rfid',
            'tracking',
            'eclass',
            'unspsc',
            'product',
            'material',
            'reference',
          ]),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GuidAliasSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/id4ns/:id4n/alias/:aliasType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          aliasType: Schema.Literals([
            'gtin',
            'article',
            'mapp',
            'item',
            'rfid',
            'tracking',
            'eclass',
            'unspsc',
            'product',
            'material',
            'reference',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/collections',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/id4ns/:id4n/properties',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/id4ns/:id4n/properties',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/id4ns/:id4n/properties',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/import/gs1',
    sValidator('json', Schema.toStandardSchemaV1(ImportGS1CodesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/microstorage/:id4n/:organization',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization: Schema.String, id4n: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/microstorage/:id4n/:organization',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization: Schema.String, id4n: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.optionalKey(Schema.String),
          'content-length': Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/multiple/id4ns/properties',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4ns: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          organizationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations',
    sValidator('json', Schema.toStandardSchemaV1(OrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/billing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/billing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/addresses/billing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/addresses/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/addresses/default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationAddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/collections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
          ),
          label: Schema.optionalKey(Schema.String),
          labelPrefix: Schema.optionalKey(Schema.String),
          property: Schema.optionalKey(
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
  .post(
    '/api/v1/organizations/:organizationId/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description: 'An image containing the new logo.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/logo',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/messaging',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/organizations/:organizationId/messaging',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QueueUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/messaging/enqueueCustomMessage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendCustomMessageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/partner',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/organizations/:organizationId/partner',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddPartnerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/partner',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RemovePartnerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/privileges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/users/invite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationUserInvitationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, username: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, username: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/organizations/:organizationId/users/:username/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, username: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String),
          owner: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/documents/:id4n/:organizationId/:fileName/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/history/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/image/:imageID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ imageID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/public/routes/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('web'))),
          interpolate: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/roles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          privilege: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/routingfiles/:id4n',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RoutingFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n/route/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String, type: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          privateRoutes: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          publicRoutes: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          interpolate: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/routingfiles/:id4n/routes/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String, type: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String),
          interpolate: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search/guids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: Schema.String,
          aliasType: Schema.Literals([
            'gtin',
            'article',
            'mapp',
            'item',
            'rfid',
            'tracking',
            'eclass',
            'unspsc',
            'product',
            'material',
            'reference',
          ]),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/search/guids/aliases/types', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/transfers/:id4n/receiveInfo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TransferReceiveInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/transfers/:id4n/sendInfo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/transfers/:id4n/sendInfo',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TransferSendInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/user/organizations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usernamePrefix: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
