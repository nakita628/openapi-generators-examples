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

export const triggersHandler = new Hono().get(
  '/triggers/status/:camera_name',
  describeRoute({
    tags: ['Events'],
    summary: 'Get triggers status',
    description:
      '**Access:** Admin role required.\n\nGets the status of all triggers for a specific camera.\n    Returns a success message or an error if the camera is not found.',
    operationId: 'get_triggers_status_triggers_status__camera_name__get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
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
  validator('param', toStandardSchemaV1(Type.Object({ camera_name: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
