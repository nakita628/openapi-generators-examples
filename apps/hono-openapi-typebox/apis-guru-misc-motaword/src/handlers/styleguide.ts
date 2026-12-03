import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountStyleGuideUploadRequestSchema,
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

export const styleguideHandler = new Hono()
  .get(
    '/styleguide',
    describeRoute({
      description:
        "Download your account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      operationId: 'downloadGlobalStyleGuide',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Style guide file streamed.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'StyleGuideNotFound',
        },
      },
      summary: 'Download account style guide',
      tags: ['Style Guide'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/styleguide',
    describeRoute({
      description:
        "Update your corporate account's global style guide. This endpoint is available only for corporate account customers. This style guide will be automatically attached to each new project under your account.",
      operationId: 'updateGlobalStyleGuide',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'FileTooLarge FileTooSmall NoFileUploaded MissingCorporateAccount',
        },
        '405': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'UnsupportedStyleGuideFormat',
        },
      },
      summary: 'Create or update the account style guide',
      tags: ['Style Guide'],
    }),
    validator('json', toStandardSchemaV1(AccountStyleGuideUploadRequestSchema)),
    validator('form', toStandardSchemaV1(AccountStyleGuideUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
