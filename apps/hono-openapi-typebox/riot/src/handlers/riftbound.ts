import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RiftboundContentV1RiftboundContentDTOSchema } from '../components'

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

export const riftboundHandler = new Hono().get(
  '/riftbound/content/v1/contents',
  describeRoute({
    tags: ['riftbound-content-v1'],
    summary: 'Get riftbound content',
    externalDocs: {
      description: 'Official API Reference',
      url: 'https://developer.riotgames.com/api-methods/#riftbound-content-v1/GET_getContent',
    },
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RiftboundContentV1RiftboundContentDTOSchema)),
          },
        },
      },
      '400': { description: 'Bad request' },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Data not found' },
      '405': { description: 'Method not allowed' },
      '415': { description: 'Unsupported media type' },
      '429': { description: 'Rate limit exceeded' },
      '500': { description: 'Internal server error' },
      '502': { description: 'Bad gateway' },
      '503': { description: 'Service unavailable' },
      '504': { description: 'Gateway timeout' },
    },
    operationId: 'riftbound-content-v1.getContent',
    description: 'Get riftbound content',
  }),
  validator('query', toStandardSchemaV1(Type.Object({ locale: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
