import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventSchema } from '../components'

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

export const eventsHandler = new Hono().get(
  '/events/:eventId',
  describeRoute({
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
    responses: {
      '400': { description: 'Bad Request - Required parameters are missing, malformed or invalid' },
      '404': { description: 'Not Found - The event was not found' },
      default: {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
        description: 'OK',
      },
    },
    summary: 'Returns an event',
    tags: ['events : Find events'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ eventId: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
