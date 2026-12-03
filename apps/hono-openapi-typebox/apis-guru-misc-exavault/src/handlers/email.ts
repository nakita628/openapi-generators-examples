import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EmptyResponseSchema } from '../components'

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

export const emailHandler = new Hono()
  .post(
    '/email/referral',
    describeRoute({
      description:
        "Invite a friend to sign up for a free trial of ExaVault. Send a [referral](/lp/referafriend/) email to an email address. If the recipient signs up for ExaVault, we'll apply a credit to your account for the referral. ",
      operationId: 'sendReferralEmail',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 201 },
              schema: resolver(toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Successful Operation',
        },
      },
      summary: 'Send referral email to a given address',
      tags: ['Email'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          emails: Type.Array(Type.String({ format: 'email' })),
          message: Type.String({
            examples: [
              'I use ExaVault for secure file sending, and so should you. Follow my link to sign up for a trial.',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/welcome/:username',
    describeRoute({
      description:
        'Send a welcome email to a user. The contents of the welcome email can be set by [PATCH /accounts](#operation/updateAccount).',
      operationId: 'sendWelcomeEmail',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: { data: [], responseStatus: 201 },
              schema: resolver(toStandardSchemaV1(EmptyResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Resend welcome email to specific user',
      tags: ['Email'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
