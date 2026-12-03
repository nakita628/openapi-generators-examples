import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema } from '../components'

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

export const lprHandler = new Hono().put(
  '/lpr/reprocess',
  describeRoute({
    tags: ['Classification'],
    summary: 'Reprocess a license plate',
    description:
      '**Access:** Admin role required.\n\nReprocesses a license plate image to update the plate.\n    Requires license plate recognition to be enabled in the configuration. The event_id\n    must exist in the database. Returns a success message or an error if license plate\n    recognition is not enabled or the event_id is invalid.',
    operationId: 'reprocess_license_plate_lpr_reprocess_put',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ event_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
