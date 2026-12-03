import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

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

export const potentiallyUndefinedFormDataHandler = new Hono().post(
  '/potentially-undefined-formData',
  describeRoute({
    summary: 'Handling for potentially undefined formData',
    description:
      'This operation contains a schema that at one point produced an edgecase within the form system where `formData` was `undefined`.',
    tags: ['Quirks'],
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Intersect([
          ApplicationApprovedEventSchema,
          Type.Object({ event_type: Type.Literal('application_approved') }),
        ]),
        Type.Intersect([
          ApplicationDeniedEventSchema,
          Type.Object({ event_type: Type.Literal('application_denied') }),
        ]),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
