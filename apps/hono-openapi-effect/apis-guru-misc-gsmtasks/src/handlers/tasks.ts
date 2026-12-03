import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PaginatedTaskSerializerV2ListSchema,
  PatchedTaskSerializerV2Schema,
  TaskAccountChangeSchema,
  TaskActionSchema,
  TaskAssignSchema,
  TaskListReorderRequestSchema,
  TaskSerializerV2Schema,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks/',
    describeRoute({
      operationId: 'tasks_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTaskSerializerV2ListSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedTaskSerializerV2ListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          account__in: Schema.optionalKey(Schema.String),
          address__apartment_number: Schema.optionalKey(Schema.String),
          address__apartment_number__icontains: Schema.optionalKey(Schema.String),
          address__apartment_number__in: Schema.optionalKey(Schema.String),
          address__apartment_number__iregex: Schema.optionalKey(Schema.String),
          address__apartment_number__istartswith: Schema.optionalKey(Schema.String),
          address__apartment_number__search: Schema.optionalKey(Schema.String),
          address__city: Schema.optionalKey(Schema.String),
          address__city__icontains: Schema.optionalKey(Schema.String),
          address__city__in: Schema.optionalKey(Schema.String),
          address__city__iregex: Schema.optionalKey(Schema.String),
          address__city__istartswith: Schema.optionalKey(Schema.String),
          address__city__search: Schema.optionalKey(Schema.String),
          address__country: Schema.optionalKey(Schema.String),
          address__country__icontains: Schema.optionalKey(Schema.String),
          address__country__in: Schema.optionalKey(Schema.String),
          address__country__iregex: Schema.optionalKey(Schema.String),
          address__country__istartswith: Schema.optionalKey(Schema.String),
          address__country__search: Schema.optionalKey(Schema.String),
          address__country_code: Schema.optionalKey(Schema.String),
          address__country_code__icontains: Schema.optionalKey(Schema.String),
          address__country_code__in: Schema.optionalKey(Schema.String),
          address__country_code__iregex: Schema.optionalKey(Schema.String),
          address__country_code__istartswith: Schema.optionalKey(Schema.String),
          address__country_code__search: Schema.optionalKey(Schema.String),
          address__formatted_address: Schema.optionalKey(Schema.String),
          address__formatted_address__icontains: Schema.optionalKey(Schema.String),
          address__formatted_address__in: Schema.optionalKey(Schema.String),
          address__formatted_address__iregex: Schema.optionalKey(Schema.String),
          address__formatted_address__istartswith: Schema.optionalKey(Schema.String),
          address__formatted_address__search: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocode_failed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocode_failed_at__gt: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__gte: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lt: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lte: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocoded_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocoded_at__gt: Schema.optionalKey(Schema.String),
          address__geocoded_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__gte: Schema.optionalKey(Schema.String),
          address__geocoded_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__lt: Schema.optionalKey(Schema.String),
          address__geocoded_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__lte: Schema.optionalKey(Schema.String),
          address__geocoded_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          address__google_place_id: Schema.optionalKey(Schema.String),
          address__google_place_id__icontains: Schema.optionalKey(Schema.String),
          address__google_place_id__in: Schema.optionalKey(Schema.String),
          address__google_place_id__iregex: Schema.optionalKey(Schema.String),
          address__google_place_id__istartswith: Schema.optionalKey(Schema.String),
          address__google_place_id__search: Schema.optionalKey(Schema.String),
          address__house_number: Schema.optionalKey(Schema.String),
          address__house_number__icontains: Schema.optionalKey(Schema.String),
          address__house_number__in: Schema.optionalKey(Schema.String),
          address__house_number__iregex: Schema.optionalKey(Schema.String),
          address__house_number__istartswith: Schema.optionalKey(Schema.String),
          address__house_number__search: Schema.optionalKey(Schema.String),
          address__point_of_interest: Schema.optionalKey(Schema.String),
          address__point_of_interest__icontains: Schema.optionalKey(Schema.String),
          address__point_of_interest__in: Schema.optionalKey(Schema.String),
          address__point_of_interest__iregex: Schema.optionalKey(Schema.String),
          address__point_of_interest__istartswith: Schema.optionalKey(Schema.String),
          address__point_of_interest__search: Schema.optionalKey(Schema.String),
          address__postal_code: Schema.optionalKey(Schema.String),
          address__postal_code__icontains: Schema.optionalKey(Schema.String),
          address__postal_code__in: Schema.optionalKey(Schema.String),
          address__postal_code__iregex: Schema.optionalKey(Schema.String),
          address__postal_code__istartswith: Schema.optionalKey(Schema.String),
          address__postal_code__search: Schema.optionalKey(Schema.String),
          address__raw_address: Schema.optionalKey(Schema.String),
          address__raw_address__icontains: Schema.optionalKey(Schema.String),
          address__raw_address__in: Schema.optionalKey(Schema.String),
          address__raw_address__iregex: Schema.optionalKey(Schema.String),
          address__raw_address__istartswith: Schema.optionalKey(Schema.String),
          address__raw_address__search: Schema.optionalKey(Schema.String),
          address__state: Schema.optionalKey(Schema.String),
          address__state__icontains: Schema.optionalKey(Schema.String),
          address__state__in: Schema.optionalKey(Schema.String),
          address__state__iregex: Schema.optionalKey(Schema.String),
          address__state__istartswith: Schema.optionalKey(Schema.String),
          address__state__search: Schema.optionalKey(Schema.String),
          address__street: Schema.optionalKey(Schema.String),
          address__street__icontains: Schema.optionalKey(Schema.String),
          address__street__in: Schema.optionalKey(Schema.String),
          address__street__iregex: Schema.optionalKey(Schema.String),
          address__street__istartswith: Schema.optionalKey(Schema.String),
          address__street__search: Schema.optionalKey(Schema.String),
          address_data: Schema.optionalKey(Schema.String),
          address_id: Schema.optionalKey(Schema.String),
          address_id__in: Schema.optionalKey(Schema.String),
          address_id__isnull: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          assignee__email: Schema.optionalKey(Schema.String),
          assignee__email__icontains: Schema.optionalKey(Schema.String),
          assignee__email__iregex: Schema.optionalKey(Schema.String),
          assignee__email__isnull: Schema.optionalKey(Schema.String),
          assignee__email__istartswith: Schema.optionalKey(Schema.String),
          assignee__email__search: Schema.optionalKey(Schema.String),
          assignee__first_name: Schema.optionalKey(Schema.String),
          assignee__first_name__icontains: Schema.optionalKey(Schema.String),
          assignee__first_name__iregex: Schema.optionalKey(Schema.String),
          assignee__first_name__isnull: Schema.optionalKey(Schema.String),
          assignee__first_name__istartswith: Schema.optionalKey(Schema.String),
          assignee__first_name__search: Schema.optionalKey(Schema.String),
          assignee__in: Schema.optionalKey(Schema.String),
          assignee__last_name: Schema.optionalKey(Schema.String),
          assignee__last_name__icontains: Schema.optionalKey(Schema.String),
          assignee__last_name__iregex: Schema.optionalKey(Schema.String),
          assignee__last_name__isnull: Schema.optionalKey(Schema.String),
          assignee__last_name__istartswith: Schema.optionalKey(Schema.String),
          assignee__last_name__search: Schema.optionalKey(Schema.String),
          assignee__phone: Schema.optionalKey(Schema.String),
          assignee__phone__icontains: Schema.optionalKey(Schema.String),
          assignee__phone__iregex: Schema.optionalKey(Schema.String),
          assignee__phone__isnull: Schema.optionalKey(Schema.String),
          assignee__phone__istartswith: Schema.optionalKey(Schema.String),
          assignee__phone__search: Schema.optionalKey(Schema.String),
          assignee_id: Schema.optionalKey(Schema.String),
          assignee_id__in: Schema.optionalKey(Schema.String),
          assignee_id__isnull: Schema.optionalKey(Schema.String),
          assignee_proximity: Schema.optionalKey(Schema.Literals(['away', 'near'])),
          assignee_proximity__in: Schema.optionalKey(Schema.String),
          barcodes__contained_by: Schema.optionalKey(Schema.String),
          barcodes__contains: Schema.optionalKey(Schema.String),
          barcodes__isnull: Schema.optionalKey(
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
          barcodes__overlap: Schema.optionalKey(Schema.String),
          cancelled_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          cancelled_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          cancelled_at__gt: Schema.optionalKey(Schema.String),
          cancelled_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          cancelled_at__gte: Schema.optionalKey(Schema.String),
          cancelled_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          cancelled_at__lt: Schema.optionalKey(Schema.String),
          cancelled_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          cancelled_at__lte: Schema.optionalKey(Schema.String),
          cancelled_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(
            Schema.Literals(['assignment', 'pick_up', 'drop_off', 'warehouse']),
          ),
          category__in: Schema.optionalKey(Schema.String),
          complete_after__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_after__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_after__gt: Schema.optionalKey(Schema.String),
          complete_after__gt_or_isnull: Schema.optionalKey(Schema.String),
          complete_after__gte: Schema.optionalKey(Schema.String),
          complete_after__gte_or_isnull: Schema.optionalKey(Schema.String),
          complete_after__lt: Schema.optionalKey(Schema.String),
          complete_after__lt_or_isnull: Schema.optionalKey(Schema.String),
          complete_after__lte: Schema.optionalKey(Schema.String),
          complete_after__lte_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_before__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_before__gt: Schema.optionalKey(Schema.String),
          complete_before__gt_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__gte: Schema.optionalKey(Schema.String),
          complete_before__gte_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__lt: Schema.optionalKey(Schema.String),
          complete_before__lt_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__lte: Schema.optionalKey(Schema.String),
          complete_before__lte_or_isnull: Schema.optionalKey(Schema.String),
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
          contact__company__icontains: Schema.optionalKey(Schema.String),
          contact__company__in: Schema.optionalKey(Schema.String),
          contact__company__iregex: Schema.optionalKey(Schema.String),
          contact__company__istartswith: Schema.optionalKey(Schema.String),
          contact__company__search: Schema.optionalKey(Schema.String),
          contact__email: Schema.optionalKey(Schema.String),
          contact__email__icontains: Schema.optionalKey(Schema.String),
          contact__email__in: Schema.optionalKey(Schema.String),
          contact__email__iregex: Schema.optionalKey(Schema.String),
          contact__email__istartswith: Schema.optionalKey(Schema.String),
          contact__email__search: Schema.optionalKey(Schema.String),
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
          contact__name__icontains: Schema.optionalKey(Schema.String),
          contact__name__in: Schema.optionalKey(Schema.String),
          contact__name__iregex: Schema.optionalKey(Schema.String),
          contact__name__istartswith: Schema.optionalKey(Schema.String),
          contact__name__search: Schema.optionalKey(Schema.String),
          contact__notes: Schema.optionalKey(Schema.String),
          contact__notes__icontains: Schema.optionalKey(Schema.String),
          contact__notes__in: Schema.optionalKey(Schema.String),
          contact__notes__iregex: Schema.optionalKey(Schema.String),
          contact__notes__istartswith: Schema.optionalKey(Schema.String),
          contact__notes__search: Schema.optionalKey(Schema.String),
          contact__phone: Schema.optionalKey(Schema.String),
          contact__phone__icontains: Schema.optionalKey(Schema.String),
          contact__phone__in: Schema.optionalKey(Schema.String),
          contact__phone__iregex: Schema.optionalKey(Schema.String),
          contact__phone__istartswith: Schema.optionalKey(Schema.String),
          contact__phone__search: Schema.optionalKey(Schema.String),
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
          contact_data: Schema.optionalKey(Schema.String),
          contact_id: Schema.optionalKey(Schema.String),
          contact_id__in: Schema.optionalKey(Schema.String),
          contact_id__isnull: Schema.optionalKey(Schema.String),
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
          created_by: Schema.optionalKey(Schema.String),
          created_by__in: Schema.optionalKey(Schema.String),
          created_by__isnull: Schema.optionalKey(Schema.String),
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
          description: Schema.optionalKey(Schema.String),
          description__icontains: Schema.optionalKey(Schema.String),
          description__iregex: Schema.optionalKey(Schema.String),
          description__istartswith: Schema.optionalKey(Schema.String),
          description__search: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(Schema.String),
          duration__gt: Schema.optionalKey(Schema.String),
          duration__gte: Schema.optionalKey(Schema.String),
          duration__lt: Schema.optionalKey(Schema.String),
          duration__lte: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          external_id__icontains: Schema.optionalKey(Schema.String),
          external_id__in: Schema.optionalKey(Schema.String),
          external_id__iregex: Schema.optionalKey(Schema.String),
          external_id__isnull: Schema.optionalKey(Schema.String),
          external_id__istartswith: Schema.optionalKey(Schema.String),
          external_id__search: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.optionalKey(Schema.String),
          id__in: Schema.optionalKey(Schema.String),
          is_optimal: Schema.optionalKey(Schema.String),
          is_optimal__isnull: Schema.optionalKey(Schema.String),
          metadata__accepted_distance: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__gt: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__gte: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__lt: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__lte: Schema.optionalKey(Schema.String),
          metadata__accepted_duration: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__gt: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__gte: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__lt: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__lte: Schema.optionalKey(Schema.String),
          metadata__active_distance: Schema.optionalKey(Schema.String),
          metadata__active_distance__gt: Schema.optionalKey(Schema.String),
          metadata__active_distance__gte: Schema.optionalKey(Schema.String),
          metadata__active_distance__lt: Schema.optionalKey(Schema.String),
          metadata__active_distance__lte: Schema.optionalKey(Schema.String),
          metadata__active_duration: Schema.optionalKey(Schema.String),
          metadata__active_duration__gt: Schema.optionalKey(Schema.String),
          metadata__active_duration__gte: Schema.optionalKey(Schema.String),
          metadata__active_duration__lt: Schema.optionalKey(Schema.String),
          metadata__active_duration__lte: Schema.optionalKey(Schema.String),
          metadata__assigned_distance: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__gt: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__gte: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__lt: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__lte: Schema.optionalKey(Schema.String),
          metadata__assigned_duration: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__gt: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__gte: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__lt: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__lte: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__gt: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__gte: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__lt: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__lte: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__gt: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__gte: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__lt: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__lte: Schema.optionalKey(Schema.String),
          metadata__completed_distance: Schema.optionalKey(Schema.String),
          metadata__completed_distance__gt: Schema.optionalKey(Schema.String),
          metadata__completed_distance__gte: Schema.optionalKey(Schema.String),
          metadata__completed_distance__lt: Schema.optionalKey(Schema.String),
          metadata__completed_distance__lte: Schema.optionalKey(Schema.String),
          metadata__completed_duration: Schema.optionalKey(Schema.String),
          metadata__completed_duration__gt: Schema.optionalKey(Schema.String),
          metadata__completed_duration__gte: Schema.optionalKey(Schema.String),
          metadata__completed_duration__lt: Schema.optionalKey(Schema.String),
          metadata__completed_duration__lte: Schema.optionalKey(Schema.String),
          metadata__documents_count: Schema.optionalKey(Schema.String),
          metadata__documents_count__gt: Schema.optionalKey(Schema.String),
          metadata__documents_count__gte: Schema.optionalKey(Schema.String),
          metadata__documents_count__lt: Schema.optionalKey(Schema.String),
          metadata__documents_count__lte: Schema.optionalKey(Schema.String),
          metadata__events_count: Schema.optionalKey(Schema.String),
          metadata__events_count__gt: Schema.optionalKey(Schema.String),
          metadata__events_count__gte: Schema.optionalKey(Schema.String),
          metadata__events_count__lt: Schema.optionalKey(Schema.String),
          metadata__events_count__lte: Schema.optionalKey(Schema.String),
          metadata__failed_distance: Schema.optionalKey(Schema.String),
          metadata__failed_distance__gt: Schema.optionalKey(Schema.String),
          metadata__failed_distance__gte: Schema.optionalKey(Schema.String),
          metadata__failed_distance__lt: Schema.optionalKey(Schema.String),
          metadata__failed_distance__lte: Schema.optionalKey(Schema.String),
          metadata__failed_duration: Schema.optionalKey(Schema.String),
          metadata__failed_duration__gt: Schema.optionalKey(Schema.String),
          metadata__failed_duration__gte: Schema.optionalKey(Schema.String),
          metadata__failed_duration__lt: Schema.optionalKey(Schema.String),
          metadata__failed_duration__lte: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__gt: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__gte: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__lt: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__lte: Schema.optionalKey(Schema.String),
          metadata__forms_count: Schema.optionalKey(Schema.String),
          metadata__forms_count__gt: Schema.optionalKey(Schema.String),
          metadata__forms_count__gte: Schema.optionalKey(Schema.String),
          metadata__forms_count__lt: Schema.optionalKey(Schema.String),
          metadata__forms_count__lte: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_accepted_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_accepted_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_active_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_active_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_active_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_active_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_assigned_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_assigned_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_cancelled_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_cancelled_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_completed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_completed_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_failed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_failed_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_transit_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_transit_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_unassigned_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_unassigned_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__signatures_count: Schema.optionalKey(Schema.String),
          metadata__signatures_count__gt: Schema.optionalKey(Schema.String),
          metadata__signatures_count__gte: Schema.optionalKey(Schema.String),
          metadata__signatures_count__lt: Schema.optionalKey(Schema.String),
          metadata__signatures_count__lte: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__gt: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__gte: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__lt: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__lte: Schema.optionalKey(Schema.String),
          metadata__transit_distance: Schema.optionalKey(Schema.String),
          metadata__transit_distance__gt: Schema.optionalKey(Schema.String),
          metadata__transit_distance__gte: Schema.optionalKey(Schema.String),
          metadata__transit_distance__lt: Schema.optionalKey(Schema.String),
          metadata__transit_distance__lte: Schema.optionalKey(Schema.String),
          metadata__transit_duration: Schema.optionalKey(Schema.String),
          metadata__transit_duration__gt: Schema.optionalKey(Schema.String),
          metadata__transit_duration__gte: Schema.optionalKey(Schema.String),
          metadata__transit_duration__lt: Schema.optionalKey(Schema.String),
          metadata__transit_duration__lte: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__gt: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__gte: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__lt: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__lte: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__gt: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__gte: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__lt: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__lte: Schema.optionalKey(Schema.String),
          'metafields__namespace:key': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          order__auto_assign: Schema.optionalKey(Schema.String),
          order__created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          order__created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          order__created_at__gt: Schema.optionalKey(Schema.String),
          order__created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          order__created_at__gte: Schema.optionalKey(Schema.String),
          order__created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          order__created_at__lt: Schema.optionalKey(Schema.String),
          order__created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          order__created_at__lte: Schema.optionalKey(Schema.String),
          order__created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          order__created_by: Schema.optionalKey(Schema.String),
          order__created_by__in: Schema.optionalKey(Schema.String),
          order__created_by__isnull: Schema.optionalKey(Schema.String),
          order__external_id: Schema.optionalKey(Schema.String),
          order__external_id__icontains: Schema.optionalKey(Schema.String),
          order__external_id__in: Schema.optionalKey(Schema.String),
          order__external_id__iregex: Schema.optionalKey(Schema.String),
          order__external_id__isnull: Schema.optionalKey(Schema.String),
          order__external_id__istartswith: Schema.optionalKey(Schema.String),
          order__external_id__search: Schema.optionalKey(Schema.String),
          order__in: Schema.optionalKey(Schema.String),
          order__orderer: Schema.optionalKey(Schema.String),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          order__reference: Schema.optionalKey(Schema.String),
          order__reference__icontains: Schema.optionalKey(Schema.String),
          order__reference__in: Schema.optionalKey(Schema.String),
          order__reference__iregex: Schema.optionalKey(Schema.String),
          order__reference__istartswith: Schema.optionalKey(Schema.String),
          order__reference__search: Schema.optionalKey(Schema.String),
          order_id: Schema.optionalKey(Schema.String),
          order_id__in: Schema.optionalKey(Schema.String),
          order_id__isnull: Schema.optionalKey(Schema.String),
          orderer: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          orderer__id: Schema.optionalKey(Schema.String),
          orderer__id__in: Schema.optionalKey(Schema.String),
          orderer__id__isnull: Schema.optionalKey(Schema.String),
          orderer__in: Schema.optionalKey(Schema.String),
          orderer__name: Schema.optionalKey(Schema.String),
          orderer__name__icontains: Schema.optionalKey(Schema.String),
          orderer_id: Schema.optionalKey(Schema.String),
          orderer_id__in: Schema.optionalKey(Schema.String),
          orderer_id__isnull: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          owner_id: Schema.optionalKey(Schema.String),
          owner_id__in: Schema.optionalKey(Schema.String),
          owner_id__isnull: Schema.optionalKey(Schema.String),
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
          position__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          position__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          position__gt: Schema.optionalKey(Schema.String),
          position__gt_or_isnull: Schema.optionalKey(Schema.String),
          position__gte: Schema.optionalKey(Schema.String),
          position__gte_or_isnull: Schema.optionalKey(Schema.String),
          position__lt: Schema.optionalKey(Schema.String),
          position__lt_or_isnull: Schema.optionalKey(Schema.String),
          position__lte: Schema.optionalKey(Schema.String),
          position__lte_or_isnull: Schema.optionalKey(Schema.String),
          previous_assignees__contained_by: Schema.optionalKey(Schema.String),
          previous_assignees__contains: Schema.optionalKey(Schema.String),
          previous_assignees__isnull: Schema.optionalKey(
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
          previous_assignees__overlap: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.String),
          priority__gt: Schema.optionalKey(Schema.String),
          priority__gte: Schema.optionalKey(Schema.String),
          priority__in: Schema.optionalKey(Schema.String),
          priority__lt: Schema.optionalKey(Schema.String),
          priority__lte: Schema.optionalKey(Schema.String),
          receiver: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          receiver__in: Schema.optionalKey(Schema.String),
          receiver_id: Schema.optionalKey(Schema.String),
          receiver_id__in: Schema.optionalKey(Schema.String),
          receiver_id__isnull: Schema.optionalKey(Schema.String),
          reference: Schema.optionalKey(Schema.String),
          reference__icontains: Schema.optionalKey(Schema.String),
          reference__in: Schema.optionalKey(Schema.String),
          reference__iregex: Schema.optionalKey(Schema.String),
          reference__istartswith: Schema.optionalKey(Schema.String),
          reference__search: Schema.optionalKey(Schema.String),
          route: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          route__in: Schema.optionalKey(Schema.String),
          route_id: Schema.optionalKey(Schema.String),
          route_id__in: Schema.optionalKey(Schema.String),
          route_id__isnull: Schema.optionalKey(Schema.String),
          scheduled_time__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduled_time__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduled_time__gt: Schema.optionalKey(Schema.String),
          scheduled_time__gt_or_isnull: Schema.optionalKey(Schema.String),
          scheduled_time__gte: Schema.optionalKey(Schema.String),
          scheduled_time__gte_or_isnull: Schema.optionalKey(Schema.String),
          scheduled_time__lt: Schema.optionalKey(Schema.String),
          scheduled_time__lt_or_isnull: Schema.optionalKey(Schema.String),
          scheduled_time__lte: Schema.optionalKey(Schema.String),
          scheduled_time__lte_or_isnull: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          size__contained_by: Schema.optionalKey(Schema.String),
          size__contains: Schema.optionalKey(Schema.String),
          size__isnull: Schema.optionalKey(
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
          size__overlap: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            Schema.Literals([
              'unassigned',
              'assigned',
              'accepted',
              'transit',
              'active',
              'completed',
              'failed',
              'cancelled',
            ]),
          ),
          state__in: Schema.optionalKey(Schema.String),
          state__in_or_isnull: Schema.optionalKey(Schema.String),
          state__not_in: Schema.optionalKey(Schema.String),
          state__not_in_or_isnull: Schema.optionalKey(Schema.String),
          task_import: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          task_import__in: Schema.optionalKey(Schema.String),
          unassignee_id: Schema.optionalKey(Schema.String),
          unassignee_id__in: Schema.optionalKey(Schema.String),
          unassignee_id__isnull: Schema.optionalKey(Schema.String),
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
          updated_at_delay_latest: Schema.optionalKey(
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
    '/tasks/',
    describeRoute({
      operationId: 'tasks_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/reorder/',
    describeRoute({
      operationId: 'tasks_reorder_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskListReorderRequestSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskListReorderRequestSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskListReorderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/reposition/',
    describeRoute({
      operationId: 'tasks_reposition_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:id/',
    describeRoute({
      operationId: 'tasks_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:id/',
    describeRoute({
      operationId: 'tasks_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/:id/',
    describeRoute({
      operationId: 'tasks_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedTaskSerializerV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/accept/',
    describeRoute({
      operationId: 'tasks_accept_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/account_change/',
    describeRoute({
      operationId: 'tasks_account_change_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskAccountChangeSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskAccountChangeSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskAccountChangeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/activate/',
    describeRoute({
      operationId: 'tasks_activate_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/assign/',
    describeRoute({
      operationId: 'tasks_assign_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskAssignSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskAssignSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskAssignSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/cancel/',
    describeRoute({
      operationId: 'tasks_cancel_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/complete/',
    describeRoute({
      operationId: 'tasks_complete_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:id/documents/',
    describeRoute({
      operationId: 'tasks_documents_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:id/events/',
    describeRoute({
      operationId: 'tasks_events_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/fail/',
    describeRoute({
      operationId: 'tasks_fail_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/reject/',
    describeRoute({
      operationId: 'tasks_reject_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:id/signatures/',
    describeRoute({
      operationId: 'tasks_signatures_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/transit/',
    describeRoute({
      operationId: 'tasks_transit_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/unaccept/',
    describeRoute({
      operationId: 'tasks_unaccept_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id/unassign/',
    describeRoute({
      operationId: 'tasks_unassign_create',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
            'application/xml; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(TaskActionSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['tasks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
