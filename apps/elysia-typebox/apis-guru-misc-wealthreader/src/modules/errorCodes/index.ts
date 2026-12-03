import { Elysia } from 'elysia'
import {
  ContractsSchema,
  ErrorSchema,
  ErrorCodesSchema,
  ErrorDetailSchema,
  StatisticsSchema,
} from '../../components/schemas'
import { ErrorCodesModel } from './model'

export const errorCodes = new Elysia()
  .model({
    Contracts: ContractsSchema,
    Error: ErrorSchema,
    ErrorCodes: ErrorCodesSchema,
    ErrorDetail: ErrorDetailSchema,
    Statistics: StatisticsSchema,
  })
  .get('/error-codes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ErrorCodesModel.getErrorCodesQuery,
    response: {
      200: ErrorCodesModel.getErrorCodesResponse200,
      400: ErrorCodesModel.getErrorCodesResponse400,
    },
    detail: {
      tags: ['entity-data'],
      summary: 'Listado de códigos de error',
      description:
        'Listado de códigos de error. Presta especial atención a que no todos los códigos de error deben recibir el mismo tratamiento por parte de tu aplicación. Ante un error de password incorrecto no debes reintentar la llamada con los mismos parámetros, pero ante un error que te indique que la entidad está en mantenimiento sí puedes reintentarlo. Pide una sesión técnica con nuestro equipo para resolver cualquier duda sobre la gestión de errores.\n',
      operationId: 'getErrorCodes',
    },
  })
