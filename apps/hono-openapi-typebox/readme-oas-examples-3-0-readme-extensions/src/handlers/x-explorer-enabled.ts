import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PetSchema } from '../components'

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

export const xExplorerEnabledHandler = new Hono()
  .post(
    '/x-explorer-enabled',
    describeRoute({
      operationId: 'x-readme_explorer-enabled',
      summary: 'Disable interactivity with the "x-readme.explorer-enabled" extension',
      description:
        'When `x-readme.explorer-enabled` is present on an operation and set to `false`, the reference guide will be non-interactive and though your users will still be able to fill out a form and receive an auto-generated code sample to use, they will not be able to make requests to your API with our "Try It" button.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-the-api-explorer',
      tags: ['Toggling interactivity'],
      responses: { '200': { description: 'OK' } },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator('json', toStandardSchemaV1(PetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/x-explorer-enabled',
    describeRoute({
      operationId: 'x-explorer-enabled',
      summary: 'Disable interactivity with the "x-explorer-enabled" extension',
      description:
        'When `x-explorer-enabled` is present on an operation and set to `false`, the reference guide will be non-interactive and though your users will still be able to fill out a form and receive an auto-generated code sample to use, they will not be able to make requests to your API with our "Try It" button.\n\nIn this case we have statically defined an `x-api-key` header with the value of `static-value`.\n\n> If this is present alongside `x-readme.explorer-enabled` then the `x-readme.explorer-enabled` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-the-api-explorer',
      tags: ['Toggling interactivity'],
      responses: { '200': { description: 'OK' } },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator('json', toStandardSchemaV1(PetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
