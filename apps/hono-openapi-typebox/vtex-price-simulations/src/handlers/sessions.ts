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

export const sessionsHandler = new Hono().post(
  '/sessions/',
  describeRoute({
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
    responses: { '200': { content: { 'application/json': { schema: {} } }, description: 'OK' } },
    summary: 'Update Order Configuration',
    tags: ['Session Management'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          public: Type.Object(
            {
              customSessionKeys: Type.Optional(
                Type.Object(
                  {
                    value: Type.Optional(
                      Type.String({ description: 'Order Configuration criteria', default: '' }),
                    ),
                  },
                  {
                    description: 'Contains every schema criteria. This is a serialized JSON object',
                    default: { value: '{"state":"ES","orderType":"res"}' },
                  },
                ),
              ),
            },
            { description: 'Object to register session criteria' },
          ),
        },
        { description: '' },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
