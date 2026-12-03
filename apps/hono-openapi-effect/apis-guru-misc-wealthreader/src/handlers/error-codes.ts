import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema, ErrorCodesSchema } from '../components'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  describeRoute({
    description:
      'Listado de códigos de error. Presta especial atención a que no todos los códigos de error deben recibir el mismo tratamiento por parte de tu aplicación. Ante un error de password incorrecto no debes reintentar la llamada con los mismos parámetros, pero ante un error que te indique que la entidad está en mantenimiento sí puedes reintentarlo. Pide una sesión técnica con nuestro equipo para resolver cualquier duda sobre la gestión de errores.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorCodesSchema))),
          },
        },
        description: 'Códigos de error junto con su descripción, posible motivo y cómo proceder',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ErrorSchema))),
          },
        },
        description: 'error',
      },
    },
    summary: 'Listado de códigos de error',
    tags: ['entity-data'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        lang: Schema.Literals(['es', 'en']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('es')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
