import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, MdsSchema } from '../components'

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

export const mdsHandler = new Hono().get(
  '/mds/car',
  describeRoute({
    description: 'Get the basic information on specifications for a car identified by a valid VIN',
    operationId: 'getMDS',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(MdsSchema)) } },
        description: 'Provides Market Days supply for year make model or trim combination',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Error',
      },
    },
    summary: 'Market Days Supply',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        api_key: Type.Optional(Type.String()),
        vin: Type.Optional(Type.String({ minLength: 10 })),
        exact: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        latitude: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        longitude: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        radius: Type.Optional(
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
        zip: Type.Optional(Type.String()),
        msa_code: Type.Optional(Type.String()),
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_sold: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        country: Type.Optional(
          Type.Union(
            [Type.Literal('US'), Type.Literal('CA'), Type.Literal('us'), Type.Literal('ca')],
            { default: 'US' },
          ),
        ),
        state: Type.Optional(Type.String()),
        city: Type.Optional(Type.String()),
        ymmt: Type.Optional(Type.String()),
        car_type: Type.Optional(
          Type.Union([Type.Literal('new'), Type.Literal('used'), Type.Literal('certified')]),
        ),
        lease_term: Type.Optional(Type.String()),
        lease_down_payment: Type.Optional(Type.String()),
        lease_emp: Type.Optional(Type.String()),
        finance_loan_term: Type.Optional(Type.String()),
        finance_loan_apr: Type.Optional(Type.String()),
        finance_emp: Type.Optional(Type.String()),
        finance_down_payment: Type.Optional(Type.String()),
        finance_down_payment_per: Type.Optional(Type.String()),
        carfax_1_owner: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        carfax_clean_title: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')]),
        ),
        year: Type.Optional(Type.String({ minLength: 4 })),
        make: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        trim: Type.Optional(Type.String()),
        dealer_id: Type.Optional(Type.String()),
        source: Type.Optional(Type.String()),
        body_type: Type.Optional(Type.String()),
        body_subtype: Type.Optional(Type.String()),
        vehicle_type: Type.Optional(Type.String()),
        cylinders: Type.Optional(Type.String()),
        transmission: Type.Optional(Type.String()),
        doors: Type.Optional(Type.String()),
        drivetrain: Type.Optional(Type.String()),
        exterior_color: Type.Optional(Type.String()),
        interior_color: Type.Optional(Type.String()),
        base_exterior_color: Type.Optional(Type.String()),
        base_interior_color: Type.Optional(Type.String()),
        engine: Type.Optional(Type.String()),
        engine_size: Type.Optional(Type.String()),
        engine_aspiration: Type.Optional(Type.String()),
        engine_block: Type.Optional(Type.String()),
        highway_mpg_range: Type.Optional(Type.String()),
        city_mpg_range: Type.Optional(Type.String()),
        miles_range: Type.Optional(Type.String()),
        price_range: Type.Optional(Type.String()),
        msrp_range: Type.Optional(Type.String()),
        dom_range: Type.Optional(Type.String()),
        dealership_group_name: Type.Optional(Type.String()),
        dom_active_range: Type.Optional(Type.String()),
        dom_180_range: Type.Optional(Type.String()),
        fuel_type: Type.Optional(Type.String()),
        dealer_type: Type.Optional(
          Type.Union([Type.Literal('franchise'), Type.Literal('independent')]),
        ),
        engine_size_range: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
