import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CommitteePageSchema } from '../components'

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

export const committeesHandler = new Hono().get(
  '/committees/',
  describeRoute({
    description:
      '\nFetch basic information about committees and filers. Use parameters to filter for\nparticular characteristics.\n\n',
    responses: {
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CommitteePageSchema)) },
        },
        description: '',
      },
    },
    tags: ['committee'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        designation: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(''),
              Type.Literal('A'),
              Type.Literal('J'),
              Type.Literal('P'),
              Type.Literal('U'),
              Type.Literal('B'),
              Type.Literal('D'),
            ]),
          ),
        ),
        max_first_f1_date: Type.Optional(Type.String({ format: 'date' })),
        min_first_f1_date: Type.Optional(Type.String({ format: 'date' })),
        cycle: Type.Optional(
          Type.Array(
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
        ),
        filing_frequency: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(''),
              Type.Literal('A'),
              Type.Literal('M'),
              Type.Literal('N'),
              Type.Literal('Q'),
              Type.Literal('T'),
              Type.Literal('W'),
              Type.Literal('-A'),
              Type.Literal('-T'),
            ]),
          ),
        ),
        sort_nulls_last: Type.Optional(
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
        sort_hide_null: Type.Optional(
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
        year: Type.Optional(
          Type.Array(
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
        ),
        state: Type.Optional(Type.Array(Type.String())),
        sponsor_candidate_id: Type.Optional(Type.Array(Type.String())),
        q: Type.Optional(Type.Array(Type.String())),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        min_last_f1_date: Type.Optional(Type.String({ format: 'date' })),
        candidate_id: Type.Optional(Type.Array(Type.String())),
        committee_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(''),
              Type.Literal('C'),
              Type.Literal('D'),
              Type.Literal('E'),
              Type.Literal('H'),
              Type.Literal('I'),
              Type.Literal('N'),
              Type.Literal('O'),
              Type.Literal('P'),
              Type.Literal('Q'),
              Type.Literal('S'),
              Type.Literal('U'),
              Type.Literal('V'),
              Type.Literal('W'),
              Type.Literal('X'),
              Type.Literal('Y'),
              Type.Literal('Z'),
            ]),
          ),
        ),
        min_first_file_date: Type.Optional(Type.String({ format: 'date' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'name' })),
        committee_id: Type.Optional(Type.Array(Type.String())),
        api_key: Type.Optional(Type.String({ default: 'DEMO_KEY' })),
        sort_null_only: Type.Optional(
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
        max_last_f1_date: Type.Optional(Type.String({ format: 'date' })),
        treasurer_name: Type.Optional(Type.Array(Type.String())),
        organization_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(''),
              Type.Literal('C'),
              Type.Literal('L'),
              Type.Literal('M'),
              Type.Literal('T'),
              Type.Literal('V'),
              Type.Literal('W'),
            ]),
          ),
        ),
        max_first_file_date: Type.Optional(Type.String({ format: 'date' })),
        party: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
