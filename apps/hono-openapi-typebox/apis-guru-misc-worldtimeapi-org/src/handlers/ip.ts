import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorJsonResponseResponse,
  ErrorTextResponseResponse,
  SuccessfulDateTimeJsonResponseResponse,
  SuccessfulDateTimeTextResponseResponse,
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

export const ipHandler = new Hono()
  .get(
    '/ip',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip/:ipv4',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeJsonResponseResponse,
        default: ErrorJsonResponseResponse,
      },
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ipv4: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip/:ipv4.txt',
    describeRoute({
      responses: {
        '200': SuccessfulDateTimeTextResponseResponse,
        default: ErrorTextResponseResponse,
      },
      summary:
        'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ipv4: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
