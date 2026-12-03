import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LicenseTemplateInfoResponse,
  LicenseTemplateListResponse,
  ErrorResponse,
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

export const licensesHandler = new Hono()
  .get(
    '/licenses',
    describeRoute({
      operationId: 'listLicenseTemplates',
      responses: { '200': LicenseTemplateListResponse },
      summary: 'Returns a list of all license templates',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licenses/:name',
    describeRoute({
      operationId: 'getLicenseTemplateInfo',
      responses: { '200': LicenseTemplateInfoResponse, default: ErrorResponse },
      summary: 'Returns information about a license template',
      tags: ['miscellaneous'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
