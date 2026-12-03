import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  SetupStateSchema,
  SetupSchema,
  CredentialsWithSecretSchema,
  ServerErrorResponse,
  BadRequestResponse,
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

export const setupLakefsHandler = new Hono()
  .get(
    '/setup_lakefs',
    describeRoute({
      tags: ['internal'],
      operationId: 'getSetupState',
      summary: 'check if the lakeFS installation is already set up',
      security: [],
      responses: {
        '200': {
          description: 'lakeFS setup state',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SetupStateSchema)) },
          },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setup_lakefs',
    describeRoute({
      tags: ['internal'],
      operationId: 'setup',
      summary: 'setup lakeFS and create a first user',
      security: [],
      responses: {
        '200': {
          description: 'user created successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CredentialsWithSecretSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '409': {
          description: 'setup was already called',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '429': { description: 'too many requests' },
        default: ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SetupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
