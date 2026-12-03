import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventSummarySchema } from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/events',
    describeRoute({
      summary: 'List Kubernetes events for a check',
      responses: {
        '200': {
          description: 'Event list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EventSummarySchema))),
            },
          },
        },
        '400': { description: 'Missing parameters' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), healthcheck: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    describeRoute({
      summary: 'Retrieve logs for a checker pod',
      responses: {
        '200': {
          description: 'Pod logs',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': { description: 'Missing parameters' },
        '406': { description: 'Unsupported format' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          healthcheck: Type.String(),
          pod: Type.String(),
          format: Type.Literal('text'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/stream',
    describeRoute({
      summary: 'Stream logs for a running checker pod',
      responses: {
        '200': {
          description: 'Streaming pod logs',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': { description: 'Missing parameters' },
        '409': { description: 'Pod not running' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), healthcheck: Type.String(), pod: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/run',
    describeRoute({
      summary: 'Trigger an immediate healthcheck run',
      responses: {
        '202': { description: 'Run started' },
        '400': { description: 'Missing parameters' },
        '404': { description: 'Check not found' },
        '409': { description: 'Check already running' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), healthcheck: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
