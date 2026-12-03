import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const categorizeHandler = new Hono().post(
  '/categorize',
  describeRoute({
    description:
      'It requires an array of transaction dictionaries. Any fields of transactions that are not required will be kept in the response. The response contains the list of transactions with two more fields: id_category and state (it indicates how the transaction has been categorized)<br><br>',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({}, { required: ['failed', 'total', 'transactions'] }),
              ),
            ),
          },
          failed: { examples: { response: { value: 1 } } },
          total: { examples: { response: { value: 2 } } },
          transactions: {
            examples: {
              response: {
                value: [
                  {
                    id_category: 84,
                    state: 'categorized_by_keyword',
                    type: 'card',
                    value: -14,
                    wording: 'the great restaurant  ',
                  },
                  {
                    id_category: 9998,
                    state: 'fail_categorizing',
                    type: 'card',
                    value: -14,
                    wording: 'toto',
                  },
                ],
              },
            },
          },
        },
        description: '',
      },
    },
    summary: 'categorize transactions without storing them',
    tags: ['Banks'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        type: Type.String({ description: 'type of the transaction (default: unknown)' }),
        value: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        wording: Type.String({ description: 'label of the transaction' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
