import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ErrorCodesSchema } from '../components'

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

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  describeRoute({
    description:
      'Listado de códigos de error. Presta especial atención a que no todos los códigos de error deben recibir el mismo tratamiento por parte de tu aplicación. Ante un error de password incorrecto no debes reintentar la llamada con los mismos parámetros, pero ante un error que te indique que la entidad está en mantenimiento sí puedes reintentarlo. Pide una sesión técnica con nuestro equipo para resolver cualquier duda sobre la gestión de errores.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(ErrorCodesSchema))),
          },
        },
        description: 'Códigos de error junto con su descripción, posible motivo y cómo proceder',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ErrorSchema))) },
        },
        description: 'error',
      },
    },
    summary: 'Listado de códigos de error',
    tags: ['entity-data'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        lang: Type.Optional(
          Type.Union([Type.Literal('es'), Type.Literal('en')], { default: 'es' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
