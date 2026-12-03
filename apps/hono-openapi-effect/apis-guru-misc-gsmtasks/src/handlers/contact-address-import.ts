import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ContactAddressBackgroundImportSchema,
  PaginatedContactAddressBackgroundImportListSchema,
  TasksBackgroundImportStateEnumSchema,
} from '../components'

export const contactAddressImportHandler = new Hono()
  .get(
    '/contact_address_import/',
    describeRoute({
      operationId: 'contact_address_import_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedContactAddressBackgroundImportListSchema),
              ),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedContactAddressBackgroundImportListSchema),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_address_import'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          completed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          completed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          completed_at__gt: Schema.optionalKey(Schema.String),
          completed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          completed_at__gte: Schema.optionalKey(Schema.String),
          completed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          completed_at__lt: Schema.optionalKey(Schema.String),
          completed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          completed_at__lte: Schema.optionalKey(Schema.String),
          completed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          failed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          failed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          failed_at__gt: Schema.optionalKey(Schema.String),
          failed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          failed_at__gte: Schema.optionalKey(Schema.String),
          failed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          failed_at__lt: Schema.optionalKey(Schema.String),
          failed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          failed_at__lte: Schema.optionalKey(Schema.String),
          failed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          page_size: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          started_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          started_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          started_at__gt: Schema.optionalKey(Schema.String),
          started_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          started_at__gte: Schema.optionalKey(Schema.String),
          started_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          started_at__lt: Schema.optionalKey(Schema.String),
          started_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          started_at__lte: Schema.optionalKey(Schema.String),
          started_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Literals(['pending', 'started', 'completed', 'failed'])),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contact_address_import/',
    describeRoute({
      operationId: 'contact_address_import_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressBackgroundImportSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressBackgroundImportSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_address_import'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactAddressBackgroundImportSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          celery_task_id: Schema.String.annotate({ readOnly: true }),
          completed_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          contact_addresses_created: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
            ),
          ).annotate({ readOnly: true }),
          contact_addresses_data: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
          ).annotate({ writeOnly: true }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          created_by: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({ readOnly: true }),
          errors: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          failed_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          started_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          state: TasksBackgroundImportStateEnumSchema.annotate({ readOnly: true }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact_address_import/:id/',
    describeRoute({
      operationId: 'contact_address_import_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressBackgroundImportSchema)),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(ContactAddressBackgroundImportSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_address_import'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
