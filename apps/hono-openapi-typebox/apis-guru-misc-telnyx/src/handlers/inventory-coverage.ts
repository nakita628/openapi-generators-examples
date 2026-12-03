import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GenericErrorResponseResponse, InventoryCoverageResponseResponse } from '../components'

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

export const inventoryCoverageHandler = new Hono().get(
  '/inventory_coverage',
  describeRoute({
    description:
      'Creates an inventory coverage request. If locality, npa or national_destination_code is used in groupBy, and no region or locality filters are used, the whole paginated set is returned.',
    operationId: 'createInventoryCoverageRequest',
    responses: { '200': InventoryCoverageResponseResponse, default: GenericErrorResponseResponse },
    summary: 'Create an inventory coverage request',
    tags: ['Inventory Level'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        'filter[npa]': Type.Optional(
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
        'filter[nxx]': Type.Optional(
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
        'filter[administrative_area]': Type.Optional(
          Type.String({ description: 'Filter by administrative area' }),
        ),
        'filter[number_type]': Type.Optional(
          Type.Union([Type.Literal('did'), Type.Literal('toll-free')], {
            description: 'Filter by number type',
          }),
        ),
        'filter[phone_number_type]': Type.Optional(
          Type.Union(
            [
              Type.Literal('local'),
              Type.Literal('toll_free'),
              Type.Literal('national'),
              Type.Literal('mobile'),
              Type.Literal('landline'),
              Type.Literal('shared_cost'),
            ],
            { description: 'Filter by phone number type' },
          ),
        ),
        'filter[country_code]': Type.Optional(
          Type.Union([Type.Literal('US'), Type.Literal('CA'), Type.Literal('GB')], {
            description: 'Filter by country. Defaults to US',
          }),
        ),
        'filter[count]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'filter[groupBy]': Type.Union(
          [
            Type.Literal('rate_center'),
            Type.Literal('locality'),
            Type.Literal('npa'),
            Type.Literal('national_destination_code'),
            Type.Literal('nxx'),
          ],
          { description: 'Filter to group results' },
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
