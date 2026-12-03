import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PaginatedContactAddressExportListSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(PaginatedContactAddressExportListSchema)),
          },
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=2.4.13': {
            schema: resolver(toStandardSchemaV1(PaginatedContactAddressExportListSchema)),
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
    toStandardSchemaV1(
      Type.Object({
        account: Type.Optional(Type.String()),
        address__apartment_number: Type.Optional(Type.String()),
        address__apartment_number__icontains: Type.Optional(Type.String()),
        address__apartment_number__iexact: Type.Optional(Type.String()),
        address__apartment_number__iregex: Type.Optional(Type.String()),
        address__apartment_number__istartswith: Type.Optional(Type.String()),
        address__apartment_number__search: Type.Optional(Type.String()),
        address__city: Type.Optional(Type.String()),
        address__city__icontains: Type.Optional(Type.String()),
        address__city__iexact: Type.Optional(Type.String()),
        address__city__iregex: Type.Optional(Type.String()),
        address__city__istartswith: Type.Optional(Type.String()),
        address__city__search: Type.Optional(Type.String()),
        address__country: Type.Optional(Type.String()),
        address__country__icontains: Type.Optional(Type.String()),
        address__country__iexact: Type.Optional(Type.String()),
        address__country__iregex: Type.Optional(Type.String()),
        address__country__istartswith: Type.Optional(Type.String()),
        address__country__search: Type.Optional(Type.String()),
        address__country_code: Type.Optional(Type.String()),
        address__country_code__icontains: Type.Optional(Type.String()),
        address__country_code__iexact: Type.Optional(Type.String()),
        address__country_code__iregex: Type.Optional(Type.String()),
        address__country_code__istartswith: Type.Optional(Type.String()),
        address__country_code__search: Type.Optional(Type.String()),
        address__formatted_address: Type.Optional(Type.String()),
        address__formatted_address__icontains: Type.Optional(Type.String()),
        address__formatted_address__iexact: Type.Optional(Type.String()),
        address__formatted_address__iregex: Type.Optional(Type.String()),
        address__formatted_address__istartswith: Type.Optional(Type.String()),
        address__formatted_address__search: Type.Optional(Type.String()),
        address__postal_code: Type.Optional(Type.String()),
        address__postal_code__icontains: Type.Optional(Type.String()),
        address__postal_code__iexact: Type.Optional(Type.String()),
        address__postal_code__iregex: Type.Optional(Type.String()),
        address__postal_code__istartswith: Type.Optional(Type.String()),
        address__postal_code__search: Type.Optional(Type.String()),
        address__state: Type.Optional(Type.String()),
        address__state__icontains: Type.Optional(Type.String()),
        address__state__iexact: Type.Optional(Type.String()),
        address__state__iregex: Type.Optional(Type.String()),
        address__state__istartswith: Type.Optional(Type.String()),
        address__state__search: Type.Optional(Type.String()),
        address__street: Type.Optional(Type.String()),
        address__street__icontains: Type.Optional(Type.String()),
        address__street__iexact: Type.Optional(Type.String()),
        address__street__iregex: Type.Optional(Type.String()),
        address__street__istartswith: Type.Optional(Type.String()),
        address__street__search: Type.Optional(Type.String()),
        contact__company: Type.Optional(Type.String()),
        contact__company__icontains: Type.Optional(Type.String()),
        contact__company__iexact: Type.Optional(Type.String()),
        contact__company__iregex: Type.Optional(Type.String()),
        contact__company__istartswith: Type.Optional(Type.String()),
        contact__company__search: Type.Optional(Type.String()),
        contact__emails__contained_by: Type.Optional(Type.String()),
        contact__emails__contains: Type.Optional(Type.String()),
        contact__emails__isnull: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        contact__emails__overlap: Type.Optional(Type.String()),
        contact__name: Type.Optional(Type.String()),
        contact__notes: Type.Optional(Type.String()),
        contact__notes__icontains: Type.Optional(Type.String()),
        contact__notes__iexact: Type.Optional(Type.String()),
        contact__notes__iregex: Type.Optional(Type.String()),
        contact__notes__istartswith: Type.Optional(Type.String()),
        contact__notes__search: Type.Optional(Type.String()),
        contact__phones__contained_by: Type.Optional(Type.String()),
        contact__phones__contains: Type.Optional(Type.String()),
        contact__phones__isnull: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        contact__phones__overlap: Type.Optional(Type.String()),
        created_at__date: Type.Optional(Type.String({ format: 'date' })),
        created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        created_at__gt: Type.Optional(Type.String()),
        created_at__gt_or_isnull: Type.Optional(Type.String()),
        created_at__gte: Type.Optional(Type.String()),
        created_at__gte_or_isnull: Type.Optional(Type.String()),
        created_at__lt: Type.Optional(Type.String()),
        created_at__lt_or_isnull: Type.Optional(Type.String()),
        created_at__lte: Type.Optional(Type.String()),
        created_at__lte_or_isnull: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        format: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('xlsx')], { default: 'json' }),
        ),
        is_orderer: Type.Optional(Type.String()),
        is_receiver: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        search: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        sourcecontact__name__icontains: Type.Optional(Type.String()),
        sourcecontact__name__iexact: Type.Optional(Type.String()),
        sourcecontact__name__iregex: Type.Optional(Type.String()),
        sourcecontact__name__istartswith: Type.Optional(Type.String()),
        sourcecontact__name__search: Type.Optional(Type.String()),
        updated_at__date: Type.Optional(Type.String({ format: 'date' })),
        updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        updated_at__gt: Type.Optional(Type.String()),
        updated_at__gt_or_isnull: Type.Optional(Type.String()),
        updated_at__gte: Type.Optional(Type.String()),
        updated_at__gte_or_isnull: Type.Optional(Type.String()),
        updated_at__lt: Type.Optional(Type.String()),
        updated_at__lt_or_isnull: Type.Optional(Type.String()),
        updated_at__lte: Type.Optional(Type.String()),
        updated_at__lte_or_isnull: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
