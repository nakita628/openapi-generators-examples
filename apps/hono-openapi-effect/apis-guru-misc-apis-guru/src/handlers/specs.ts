import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APISchema } from '../components'

export const specsHandler = new Hono()
  .get(
    '/specs/:provider/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is no serviceName.',
      operationId: 'getAPI',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APISchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API',
      tags: ['APIs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
          api: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['2.1.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/specs/:provider/:service/:api.json',
    describeRoute({
      description:
        'Returns the API entry for one specific version of an API where there is a serviceName.',
      operationId: 'getServiceAPI',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APISchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve one version of a particular API with a serviceName.',
      tags: ['APIs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
          service: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['graph'] }),
          api: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['2.1.0'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
