import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, UserSchema, DataHelloSchema, DataOnboardSchema } from '../components'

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

export const onboardHandler = new Hono()
  .get(
    '/onboard/hello',
    describeRoute({
      tags: ['Onboarding'],
      summary: 'Check Onboarding Status',
      description:
        "This will tell you whether the current account requires onboarding or whether you can continue to send requests as usual. You may skip calling this if you're restoring an existing session.",
      operationId: 'hello_hello',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataHelloSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/onboard/complete',
    describeRoute({
      tags: ['Onboarding'],
      summary: 'Complete Onboarding',
      description:
        'This sets a new username, completes onboarding and allows a user to start using Revolt.',
      operationId: 'complete_complete',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }],
    }),
    validator('json', toStandardSchemaV1(DataOnboardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
