import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  ScreenshotNotFoundSchema,
  ScreenshotTestResponseSchema,
  ZippedScreenshotsSuccessSchema,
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

export const testIdHandler = new Hono()
  .get(
    '/:test_id',
    describeRoute({
      description: 'To fetch specified screenshot details',
      operationId: 'screenshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScreenshotTestResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedSchema)) },
          },
          description: 'Access denied. Auth error.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenSchema)) },
          },
          description: 'Access denied. Auth error.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScreenshotNotFoundSchema)) },
          },
          description: 'Resource not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Fetch specified screenshot details',
      tags: ['Get Screenshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ test_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:test_id/zip',
    describeRoute({
      description: 'Fetch Zipped Screenshots',
      operationId: 'ZippedScreenshots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ZippedScreenshotsSuccessSchema)),
            },
          },
          description: 'successful operation',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedSchema)) },
          },
          description: 'Access denied. Auth error.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenSchema)) },
          },
          description: 'Access denied. Auth error.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScreenshotNotFoundSchema)) },
          },
          description: 'Resource not found',
        },
      },
      security: [{ basicAuth: [] }],
      summary: 'Fetch Zipped Screenshots',
      tags: ['Get Zipped Screenshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ test_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
