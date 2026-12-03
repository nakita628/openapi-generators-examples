import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountGlossaryUploadRequestSchema,
  ErrorSchema,
  OperationStatusSchema,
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

export const glossaryHandler = new Hono()
  .get(
    '/glossary',
    describeRoute({
      description:
        "Download your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      operationId: 'downloadGlobalGlossary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Glossary file streamed.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'GlossaryNotFound',
        },
      },
      summary: 'Download account glossary.',
      tags: ['Glossary'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/glossary',
    describeRoute({
      description:
        "Update your corporate account's global glossary. This endpoint is available only for corporate account customers. This glossary will be automatically attached to each new project under your account.",
      operationId: 'updateGlobalGlossary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'FileTooLarge FileTooSmall NoFileUploaded',
        },
        '405': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UnsupportedGlossaryFormat',
        },
      },
      summary: 'Create or update the account glossary',
      tags: ['Glossary'],
    }),
    validator('json', toStandardSchemaV1(AccountGlossaryUploadRequestSchema)),
    validator('form', toStandardSchemaV1(AccountGlossaryUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
