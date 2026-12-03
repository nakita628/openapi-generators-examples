import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProvisioningJobCompletionSchema, ProvisioningJobInfoSchema } from '../components'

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

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  describeRoute({
    description:
      'Provisioning failures may occur. Contact support in the event of a failure or wait for error resolution.<br />\r\nDo NOT retry provisioning until the job reports finished or cancelled.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ProvisioningJobInfoSchema)) },
        },
        description: 'Success',
      },
      '201': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ProvisioningJobCompletionSchema)),
          },
        },
        description: 'Success',
        headers: {
          Location: {
            description: 'The location of the created resource.',
            schema: { type: 'string' },
          },
        },
      },
    },
    summary: 'Detail of a provisioning job',
    tags: ['Provisioning jobs'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
  validator('query', toStandardSchemaV1(Type.Object({ job_id: Type.String({ format: 'uuid' }) }))),
  (c) => { throw new Error('Not implemented') },
)
