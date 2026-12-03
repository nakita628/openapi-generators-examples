import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorJsonResponseResponse,
  ErrorTextResponseResponse,
  SuccessfulDateTimeJsonResponseResponse,
  SuccessfulDateTimeTextResponseResponse,
  SuccessfulListJsonResponseResponse,
  SuccessfulListTextResponseResponse,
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

export const timezoneHandler = new Hono()
  .get(
    '/timezone',
    describeRoute({
      responses: { default: SuccessfulListJsonResponseResponse },
      summary: 'a listing of all timezones.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area',
    describeRoute({
      responses: { '200': SuccessfulListJsonResponseResponse, default: ErrorJsonResponseResponse },
      summary: 'a listing of all timezones available for that area.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ area: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area.txt',
    describeRoute({
      responses: { '200': SuccessfulListTextResponseResponse, default: ErrorTextResponseResponse },
      summary: 'a listing of all timezones available for that area.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ area: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ area: Type.String(), location: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location.txt',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeTextResponseResponse,
        default: ErrorTextResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ area: Type.String(), location: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ area: Type.String(), location: Type.String(), region: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeTextResponseResponse,
        default: ErrorTextResponseResponse,
      },
      summary: 'request the current time for a timezone.',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ area: Type.String(), location: Type.String(), region: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
