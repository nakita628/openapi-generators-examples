import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const feedbackHandler = new Hono().post(
  '/feedback',
  describeRoute({
    description: 'Allows users to send feedback about the trashnothing.com site or apps.',
    operationId: 'send_feedback',
    responses: { '200': { description: 'The feedback has been sent.' } },
    summary: 'Send feedback',
    tags: ['misc'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        message: Type.String({ description: 'The message.' }),
        meta: Type.Optional(
          Type.String({
            description:
              'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
          }),
        ),
        subject: Type.String({ description: 'The subject.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
