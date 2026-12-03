import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateSslCertificateRequestSchema,
  SslCertificateRequestSchema,
  SslCertificateRequestDetailSchema,
} from '../components'

export const sslcertificaterequestsHandler = new Hono()
  .get(
    '/sslcertificaterequests',
    describeRoute({
      operationId: 'GetSslCertificateRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SslCertificateRequestSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The number of items to skip in the resultset.' }),
          ),
          take: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of items to return in the resultset. The returned count can be equal or less than this number.',
              }),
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
    validator('json', Schema.toStandardSchemaV1(CreateSslCertificateRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SslCertificateRequestDetailSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The id of the certificate request.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ description: 'The id of the certificate request.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
