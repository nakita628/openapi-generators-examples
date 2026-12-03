import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EntitiesSchema, EntityDataSchema, ErrorSchema } from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    describeRoute({
      description:
        'Obtiene el listado de entidades soportadas y la información necesaria para dibujar el formulario de login de la entidad.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EntitiesSchema)) } },
          description: 'listado de entidades',
        },
        '400': {
          content: { 'application/json': { schema: resolver(z.array(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Obtiene el listado de entidades soportadas',
      tags: ['entity-data'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities',
    describeRoute({
      description:
        'Obtiene los activos financieros y el detalle de su composición de carteras de inversión compuestas por acciones o fondos, tarjetas de crédito, seguros y préstamos. Incluye información de titularidad de cada uno de los activos así como identificadores únicos que facilitan el tratamiento del dato. Es posible obtener datos Mock. Consulte con el equipo técnico cómo hacerlo.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(EntityDataSchema)) } },
          description: 'datos obtenidos de la entidad',
        },
        '400': {
          content: { 'application/json': { schema: resolver(z.array(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Obtiene los activos financieros y el detalle de su composición',
      tags: ['entity-data'],
    }),
    validator(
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
