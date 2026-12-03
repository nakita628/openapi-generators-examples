import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, FileNeedsVendorSchema, VendorInvitationListSchema } from '../components'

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

export const invitationHandler = new Hono().post(
  '/invitation/vendors',
  describeRoute({
    description: 'Get vendor list for compiled invitation needs',
    operationId: 'getInvitationVendors',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(VendorInvitationListSchema)) },
        },
        description: 'Invitation need grouped by vendor',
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
    summary: 'Get vendor list for compiled invitation needs',
    tags: ['Invitation'],
  }),
  validator('json', toStandardSchemaV1(Type.Array(FileNeedsVendorSchema))),
  (c) => { throw new Error('Not implemented') },
)
