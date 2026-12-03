import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SshKeyDetailSchema } from '../components'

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

export const sshHandler = new Hono().get(
  '/ssh',
  describeRoute({
    operationId: 'GetAllSshKeys',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(SshKeyDetailSchema))),
          },
        },
        description: 'Success',
        headers: {
          'X-Paging-Skipped': {
            description: 'The number of results that have been skipped.',
            schema: { type: 'integer' },
          },
          'X-Paging-Take': {
            description:
              'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
            schema: { type: 'integer' },
          },
          'X-Paging-TotalResults': {
            description: 'The total number of results regardless of paging.',
            schema: { type: 'integer' },
          },
        },
      },
    },
    summary: 'Overview of SSH keys',
    tags: ['SSH'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        skip: Type.Optional(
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
        take: Type.Optional(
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
