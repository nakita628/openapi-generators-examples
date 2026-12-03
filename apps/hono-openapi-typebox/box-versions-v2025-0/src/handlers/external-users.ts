import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ExternalUsersSubmitDeleteJobRequestSchema,
  ExternalUsersSubmitDeleteJobResponseSchema,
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

export const externalUsersHandler = new Hono().post(
  '/external_users/submit_delete_job',
  describeRoute({
    operationId: 'post_external_users_submit_delete_job_v2025.0',
    summary: 'Submit job to delete external users',
    description:
      'Delete external users from current user enterprise. This will remove each\nexternal user from all invited collaborations within the current enterprise.',
    responses: {
      '207': {
        description:
          'Multi-status response containing the result for each external user deletion request.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ExternalUsersSubmitDeleteJobResponseSchema)),
          },
        },
      },
      '404': {
        description:
          'Returns an error if the listed external users are not found, or the authenticated\nuser does not have the right permissions to delete external users.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['External Users'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
  validator('json', toStandardSchemaV1(ExternalUsersSubmitDeleteJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
