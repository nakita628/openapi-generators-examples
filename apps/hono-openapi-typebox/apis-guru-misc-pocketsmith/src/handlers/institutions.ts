import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  InstitutionSchema,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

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

export const institutionsHandler = new Hono()
  .get(
    '/institutions/:id',
    describeRoute({
      description: 'Gets an institution by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstitutionSchema)) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/institutions/:id',
    describeRoute({
      description: 'Updates the title and currency code for an institution.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstitutionSchema)) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          currency_code: Type.Optional(
            Type.String({
              description: 'A new currency code for the institution.',
              examples: ['NZD'],
            }),
          ),
          title: Type.Optional(
            Type.String({
              description: 'A new title for the institution.',
              examples: ['Bank of Foo'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/institutions/:id',
    describeRoute({
      description:
        'Deletes an institution and all data within. Alternatively, another institution can be provided to merge the data into to avoid losing it.',
      responses: {
        '204': { description: 'Success' },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Delete institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          merge_into_institution_id: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:id/accounts',
    describeRoute({
      description: 'Lists accounts belonging to an institution by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AccountSchema))) },
          },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List accounts in institution',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
