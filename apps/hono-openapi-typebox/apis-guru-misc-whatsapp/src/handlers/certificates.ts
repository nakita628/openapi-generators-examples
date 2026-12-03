import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const certificatesHandler = new Hono()
  .post(
    '/certificates/external',
    describeRoute({
      deprecated: false,
      operationId: 'UploadCertificate',
      responses: { '200': { description: '' } },
      summary: 'Upload-Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/certificates/external/ca',
    describeRoute({
      deprecated: false,
      operationId: 'DownloadCaCertificate',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      summary: 'Download-CA-Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/certificates/webhooks/ca',
    describeRoute({
      deprecated: false,
      operationId: 'DownloadWebhookCaCertificate',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      summary: 'Download Webhook CA Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/certificates/webhooks/ca',
    describeRoute({
      deprecated: false,
      operationId: 'UploadWebhookCaCertificate',
      responses: { '200': { description: '' } },
      summary: 'Upload Webhook CA Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/certificates/webhooks/ca',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteWebhookCaCertificate',
      responses: { '200': { description: '' } },
      summary: 'Delete Webhook CA Certificate',
      tags: ['Certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
