import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const entitiesHandler = new Hono()
  .get('/entities', (c) => { throw new Error('Not implemented') })
  .post(
    '/entities',
    sValidator(
      'form',
      z.object({
        OTP: z
          .string()
          .meta({
            description:
              'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación, si el tipo de desafío es OTP. Requiere la clave que la entidad le ha enviado al usario final',
          })
          .exactOptional(),
        SESSION: z
          .string()
          .meta({
            description:
              'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación. Requiere el valor de SESSION obtenido en la primera petición',
          })
          .exactOptional(),
        api_key: z
          .string()
          .meta({ description: 'Identifica al cliente en el servicio' })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description: 'Nombre de la entidad. El listado completo está disponible con GET',
          })
          .exactOptional(),
        contract_code: z
          .string()
          .meta({
            description:
              'Solo necesario cuando el usuario puede acceder a más de un contrato. El listado de contratos disponibles se obtiene al realizar una conexión con un usuario con opción a trabajar con varios contratos en su entidad (que al hacer login en su banca online ve como primera opción una pantalla de selección de contratos) y cuya llamada a la API no se le ha especificado un valor a contract_code',
          })
          .exactOptional(),
        document_type: z
          .enum(['NIF', 'Pasaporte', 'Tarjeta de residencia'])
          .meta({
            description:
              'Tipo de documento, requerido según la entidad. Si es requerido o no, está indicado en el listado de entidades. Ver definición.',
            examples: ['NIF'],
          })
          .exactOptional(),
        password: z.string().meta({ description: 'Contraseña' }).exactOptional(),
        second_password: z
          .string()
          .meta({ description: 'Segunda contraseña, requerida según la entidad.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'Valor para credenciales custodiadas, tokenizadas previamente mediante una llamada a este método con el valor de tokenize=true. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
          })
          .exactOptional(),
        tokenize: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indica si Wealth Reader debe custodiar los credenciales, de tal manera que incluído en el body de respuesta estará un token que permite conectar con la entidad sin necesidad de conocer los credenciales: document_type, user, password, second_password, contract_code',
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'Usuario. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
