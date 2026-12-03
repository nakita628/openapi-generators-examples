import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateSslCertificateRequestSchema,
  SslCertificateRequestSchema,
  SslCertificateRequestDetailSchema,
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

export const sslcertificaterequestsHandler = new Hono()
  .get(
    '/sslcertificaterequests',
    describeRoute({
      operationId: 'GetSslCertificateRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SslCertificateRequestSchema))),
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
      summary: 'Overview of SSL certificate requests',
      tags: ['SSL certificate requests'],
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
  .post(
    '/sslcertificaterequests',
    describeRoute({
      description:
        'Executing this method causes the purchase of a paying product.<br />\r\nLog on to our website to see your current (renewal) prices or contact our Sales department.<br />\r\nPlease note that promotional pricing does not apply for purchases made through our API.',
      operationId: 'AddSslCertificateRequest',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Add a SSL certificate request',
      tags: ['SSL certificate requests'],
    }),
    validator('json', toStandardSchemaV1(CreateSslCertificateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificaterequests/:id',
    describeRoute({
      operationId: 'GetSslCertificateRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SslCertificateRequestDetailSchema)),
            },
          },
          description: 'Success',
        },
        '303': {
          description: 'Redirect',
          headers: {
            Location: {
              description:
                'The location referring to a resource that replaced the original resource.',
              schema: { type: 'string' },
            },
          },
        },
        '410': { description: 'The resource existed in the past, but is no longer available.' },
      },
      summary: 'Detail of a SSL certificate request',
      tags: ['SSL certificate requests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sslcertificaterequests/:id',
    describeRoute({
      operationId: 'VerifySslCertificateRequestDomainValidations',
      responses: {
        '202': { description: 'Success' },
        '303': {
          description: 'Redirect',
          headers: {
            Location: {
              description:
                'The location referring to a resource that replaced the original resource.',
              schema: { type: 'string' },
            },
          },
        },
        '410': { description: 'The resource existed in the past, but is no longer available.' },
      },
      summary: 'Verify the SSL certificate request domain validations',
      tags: ['SSL certificate requests'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
