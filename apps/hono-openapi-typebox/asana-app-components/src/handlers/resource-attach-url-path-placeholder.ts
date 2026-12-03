import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachResourceRequestSchema,
  AttachedResourceResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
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

export const resourceAttachUrlPathPlaceholderHandler = new Hono().post(
  '/resource_attach_url_path_placeholder',
  describeRoute({
    summary: 'Attach resource',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen the user attaches a resource URL to a task, Asana will make a signed request to the specified `resource_attach_url` in the app configuration. Information about the attached resource should be included in the response.',
    tags: ['Lookups'],
    operationId: 'attachResource',
    responses: {
      '200': {
        description: 'Successfully attached the resource to the given object.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttachedResourceResponseSchema)),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator('json', toStandardSchemaV1(AttachResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
