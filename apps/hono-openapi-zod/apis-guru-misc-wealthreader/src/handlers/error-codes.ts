import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, ErrorCodesSchema } from '../components'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  describeRoute({
    description:
      'Listado de códigos de error. Presta especial atención a que no todos los códigos de error deben recibir el mismo tratamiento por parte de tu aplicación. Ante un error de password incorrecto no debes reintentar la llamada con los mismos parámetros, pero ante un error que te indique que la entidad está en mantenimiento sí puedes reintentarlo. Pide una sesión técnica con nuestro equipo para resolver cualquier duda sobre la gestión de errores.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ErrorCodesSchema)) } },
        description: 'Códigos de error junto con su descripción, posible motivo y cómo proceder',
      },
      '400': {
        content: { 'application/json': { schema: resolver(z.array(ErrorSchema)) } },
        description: 'error',
      },
    },
    summary: 'Listado de códigos de error',
    tags: ['entity-data'],
  }),
  validator('query', z.object({ lang: z.enum(['es', 'en']).default('es').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
