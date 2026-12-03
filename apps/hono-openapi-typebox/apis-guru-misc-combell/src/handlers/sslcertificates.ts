import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SslCertificateSchema,
  SslCertificateDetailSchema,
  SslCertificateFileFormatSchema,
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

export const sslcertificatesHandler = new Hono()
  .get(
    '/sslcertificates',
    describeRoute({
      operationId: 'GetSslCertificates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SslCertificateSchema))),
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
      summary: 'Overview of SSL certificates',
      tags: ['SSL certificates'],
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
  .get(
    '/sslcertificates/:sha1Fingerprint',
    describeRoute({
      operationId: 'GetSslCertificate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SslCertificateDetailSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Detail of a SSL certificate',
      tags: ['SSL certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sha1Fingerprint: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sha1_fingerprint: Type.String({
            description: 'The SHA-1 fingerprint of the certificate.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificates/:sha1Fingerprint/download',
    describeRoute({
      description:
        'Returns the certifcate as binary data with the content-type and the filename information in the response headers.',
      operationId: 'DownloadCertificate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Success',
        },
        '400': { description: 'Invalid file_format or invalid password' },
      },
      summary: 'Download a SSL certificate',
      tags: ['SSL certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sha1Fingerprint: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sha1_fingerprint: Type.String({
            description: 'The SHA-1 fingerprint of the certificate.',
          }),
          file_format: SslCertificateFileFormatSchema,
          password: Type.String({
            description: 'The password used to protect the certificate file.<br />',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
