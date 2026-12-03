import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OperationStatusSchema } from '../components'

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

export const resendEmailConfirmationHandler = new Hono().post(
  '/resend-email-confirmation',
  describeRoute({
    operationId: 'sendEmailConfirmation',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  OperationStatusSchema,
                  Type.Object({
                    status: Type.Optional(
                      Type.Union([Type.Literal('success'), Type.Literal('already_confirmed')], {
                        default: 'success',
                      }),
                    ),
                  }),
                ]),
              ),
            ),
          },
        },
        description:
          'When confirmation email is sent, status is `success`, or `already_confirmed` when user has already confirmed their email address.',
      },
    },
    summary: 'Sends email confirmation email for current user',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
