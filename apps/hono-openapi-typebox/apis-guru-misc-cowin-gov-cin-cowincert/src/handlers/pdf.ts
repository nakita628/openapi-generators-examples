import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CertificateRequestSchema } from '../components'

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

export const pdfHandler = new Hono().post(
  '/pdf/certificate',
  describeRoute({
    operationId: 'getCertificatePdf',
    responses: { '400': { content: {}, description: 'Bad request' } },
    security: [{ cert_auth: ['read:cert'] }],
    summary: 'Download the certificate in pdf format',
    tags: ['certificate'],
  }),
  validator('json', toStandardSchemaV1(CertificateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
