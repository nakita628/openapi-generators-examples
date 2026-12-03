import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IndexNotFoundResponse,
  IndexInSameAppResponse,
  IndexAlreadyExistsResponse,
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

export const accountCopyIndexHandler = new Hono().get(
  '/accountCopyIndex',
  describeRoute({
    tags: ['search'],
    operationId: 'accountCopyIndex',
    summary:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`',
    description:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`.\n',
    responses: {
      '400': IndexInSameAppResponse,
      '403': IndexAlreadyExistsResponse,
      '404': IndexNotFoundResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        sourceIndexName: Type.String(),
        destinationAppID: Type.String(),
        destinationApiKey: Type.String(),
        destinationIndexName: Type.String(),
        batchSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
