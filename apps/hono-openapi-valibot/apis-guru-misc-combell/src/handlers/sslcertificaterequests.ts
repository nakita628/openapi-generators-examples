import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(SslCertificateRequestSchema)) },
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
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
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
    validator('json', CreateSslCertificateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sslcertificaterequests/:id',
    describeRoute({
      operationId: 'GetSslCertificateRequest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SslCertificateRequestDetailSchema) } },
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The id of the certificate request.'),
        ),
      }),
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
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The id of the certificate request.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
