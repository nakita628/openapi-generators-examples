import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PaginatedContactAddressExportListSchema } from '../components'

export const contactAddressExportsHandler = new Hono().get(
  '/contact_address_exports/',
  describeRoute({
    description:
      'This view has multiple renderer classes available: `json` and `xlsx`. In order to export the data as an excel file, just set query argument `format` to `xlsx`.When downloading `xlsx` format, use Accept header `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=...`\n\nThe user can request what fields and in what order will be rendered using query argument `fields`. This is a comma separated list of field names used in the API.\n\nWhen exporting to **excel**, the column names may be changed based on pre-defined field names and width mapping.\n\nAvailable since version 2.2.1',
    operationId: 'contact_address_exports_list',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PaginatedContactAddressExportListSchema)),
          },
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PaginatedContactAddressExportListSchema)),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['contact_address_exports'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        account: Schema.optionalKey(Schema.String),
        address__apartment_number: Schema.optionalKey(Schema.String),
        address__apartment_number__icontains: Schema.optionalKey(Schema.String),
        address__apartment_number__iexact: Schema.optionalKey(Schema.String),
        address__apartment_number__iregex: Schema.optionalKey(Schema.String),
        address__apartment_number__istartswith: Schema.optionalKey(Schema.String),
        address__apartment_number__search: Schema.optionalKey(Schema.String),
        address__city: Schema.optionalKey(Schema.String),
        address__city__icontains: Schema.optionalKey(Schema.String),
        address__city__iexact: Schema.optionalKey(Schema.String),
        address__city__iregex: Schema.optionalKey(Schema.String),
        address__city__istartswith: Schema.optionalKey(Schema.String),
        address__city__search: Schema.optionalKey(Schema.String),
        address__country: Schema.optionalKey(Schema.String),
        address__country__icontains: Schema.optionalKey(Schema.String),
        address__country__iexact: Schema.optionalKey(Schema.String),
        address__country__iregex: Schema.optionalKey(Schema.String),
        address__country__istartswith: Schema.optionalKey(Schema.String),
        address__country__search: Schema.optionalKey(Schema.String),
        address__country_code: Schema.optionalKey(Schema.String),
        address__country_code__icontains: Schema.optionalKey(Schema.String),
        address__country_code__iexact: Schema.optionalKey(Schema.String),
        address__country_code__iregex: Schema.optionalKey(Schema.String),
        address__country_code__istartswith: Schema.optionalKey(Schema.String),
        address__country_code__search: Schema.optionalKey(Schema.String),
        address__formatted_address: Schema.optionalKey(Schema.String),
        address__formatted_address__icontains: Schema.optionalKey(Schema.String),
        address__formatted_address__iexact: Schema.optionalKey(Schema.String),
        address__formatted_address__iregex: Schema.optionalKey(Schema.String),
        address__formatted_address__istartswith: Schema.optionalKey(Schema.String),
        address__formatted_address__search: Schema.optionalKey(Schema.String),
        address__postal_code: Schema.optionalKey(Schema.String),
        address__postal_code__icontains: Schema.optionalKey(Schema.String),
        address__postal_code__iexact: Schema.optionalKey(Schema.String),
        address__postal_code__iregex: Schema.optionalKey(Schema.String),
        address__postal_code__istartswith: Schema.optionalKey(Schema.String),
        address__postal_code__search: Schema.optionalKey(Schema.String),
        address__state: Schema.optionalKey(Schema.String),
        address__state__icontains: Schema.optionalKey(Schema.String),
        address__state__iexact: Schema.optionalKey(Schema.String),
        address__state__iregex: Schema.optionalKey(Schema.String),
        address__state__istartswith: Schema.optionalKey(Schema.String),
        address__state__search: Schema.optionalKey(Schema.String),
        address__street: Schema.optionalKey(Schema.String),
        address__street__icontains: Schema.optionalKey(Schema.String),
        address__street__iexact: Schema.optionalKey(Schema.String),
        address__street__iregex: Schema.optionalKey(Schema.String),
        address__street__istartswith: Schema.optionalKey(Schema.String),
        address__street__search: Schema.optionalKey(Schema.String),
        contact__company: Schema.optionalKey(Schema.String),
        contact__company__icontains: Schema.optionalKey(Schema.String),
        contact__company__iexact: Schema.optionalKey(Schema.String),
        contact__company__iregex: Schema.optionalKey(Schema.String),
        contact__company__istartswith: Schema.optionalKey(Schema.String),
        contact__company__search: Schema.optionalKey(Schema.String),
        contact__emails__contained_by: Schema.optionalKey(Schema.String),
        contact__emails__contains: Schema.optionalKey(Schema.String),
        contact__emails__isnull: Schema.optionalKey(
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
        contact__emails__overlap: Schema.optionalKey(Schema.String),
        contact__name: Schema.optionalKey(Schema.String),
        contact__notes: Schema.optionalKey(Schema.String),
        contact__notes__icontains: Schema.optionalKey(Schema.String),
        contact__notes__iexact: Schema.optionalKey(Schema.String),
        contact__notes__iregex: Schema.optionalKey(Schema.String),
        contact__notes__istartswith: Schema.optionalKey(Schema.String),
        contact__notes__search: Schema.optionalKey(Schema.String),
        contact__phones__contained_by: Schema.optionalKey(Schema.String),
        contact__phones__contains: Schema.optionalKey(Schema.String),
        contact__phones__isnull: Schema.optionalKey(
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
        contact__phones__overlap: Schema.optionalKey(Schema.String),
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
        fields: Schema.optionalKey(Schema.String),
        format: Schema.Literals(['json', 'xlsx']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('json')),
        ),
        is_orderer: Schema.optionalKey(Schema.String),
        is_receiver: Schema.optionalKey(Schema.String),
        ordering: Schema.optionalKey(Schema.String),
        page: Schema.optionalKey(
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
        search: Schema.optionalKey(Schema.String),
        source: Schema.optionalKey(Schema.String),
        sourcecontact__name__icontains: Schema.optionalKey(Schema.String),
        sourcecontact__name__iexact: Schema.optionalKey(Schema.String),
        sourcecontact__name__iregex: Schema.optionalKey(Schema.String),
        sourcecontact__name__istartswith: Schema.optionalKey(Schema.String),
        sourcecontact__name__search: Schema.optionalKey(Schema.String),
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
