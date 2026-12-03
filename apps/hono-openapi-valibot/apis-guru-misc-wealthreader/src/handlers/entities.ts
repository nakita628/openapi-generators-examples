import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EntitiesSchema, EntityDataSchema, ErrorSchema } from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    describeRoute({
      description:
        'Obtiene el listado de entidades soportadas y la información necesaria para dibujar el formulario de login de la entidad.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(EntitiesSchema)) } },
          description: 'listado de entidades',
        },
        '400': {
          content: { 'application/json': { schema: resolver(v.array(ErrorSchema)) } },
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
          content: { 'application/json': { schema: resolver(v.array(EntityDataSchema)) } },
          description: 'datos obtenidos de la entidad',
        },
        '400': {
          content: { 'application/json': { schema: resolver(v.array(ErrorSchema)) } },
          description: 'error',
        },
      },
      summary: 'Obtiene los activos financieros y el detalle de su composición',
      tags: ['entity-data'],
    }),
    validator(
      'form',
      v.object({
        OTP: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación, si el tipo de desafío es OTP. Requiere la clave que la entidad le ha enviado al usario final',
            ),
          ),
        ),
        SESSION: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación. Requiere el valor de SESSION obtenido en la primera petición',
            ),
          ),
        ),
        api_key: v.optional(
          v.pipe(v.string(), v.description('Identifica al cliente en el servicio')),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description('Nombre de la entidad. El listado completo está disponible con GET'),
          ),
        ),
        contract_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Solo necesario cuando el usuario puede acceder a más de un contrato. El listado de contratos disponibles se obtiene al realizar una conexión con un usuario con opción a trabajar con varios contratos en su entidad (que al hacer login en su banca online ve como primera opción una pantalla de selección de contratos) y cuya llamada a la API no se le ha especificado un valor a contract_code',
            ),
          ),
        ),
        document_type: v.optional(
          v.pipe(
            v.picklist(['NIF', 'Pasaporte', 'Tarjeta de residencia']),
            v.description(
              'Tipo de documento, requerido según la entidad. Si es requerido o no, está indicado en el listado de entidades. Ver definición.',
            ),
            v.metadata({ examples: ['NIF'] }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description('Contraseña'))),
        second_password: v.optional(
          v.pipe(v.string(), v.description('Segunda contraseña, requerida según la entidad.')),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Valor para credenciales custodiadas, tokenizadas previamente mediante una llamada a este método con el valor de tokenize=true. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
            ),
          ),
        ),
        tokenize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Indica si Wealth Reader debe custodiar los credenciales, de tal manera que incluído en el body de respuesta estará un token que permite conectar con la entidad sin necesidad de conocer los credenciales: document_type, user, password, second_password, contract_code',
          ),
        ),
        user: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Usuario. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
