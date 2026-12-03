import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EntitiesSchema, EntityDataSchema, ErrorSchema } from '../components'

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

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    describeRoute({
      description:
        'Obtiene el listado de entidades soportadas y la información necesaria para dibujar el formulario de login de la entidad.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EntitiesSchema))),
            },
          },
          description: 'listado de entidades',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ErrorSchema))) },
          },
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EntityDataSchema))),
            },
          },
          description: 'datos obtenidos de la entidad',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ErrorSchema))) },
          },
          description: 'error',
        },
      },
      summary: 'Obtiene los activos financieros y el detalle de su composición',
      tags: ['entity-data'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          OTP: Type.Optional(
            Type.String({
              description:
                'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación, si el tipo de desafío es OTP. Requiere la clave que la entidad le ha enviado al usario final',
            }),
          ),
          SESSION: Type.Optional(
            Type.String({
              description:
                'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación. Requiere el valor de SESSION obtenido en la primera petición',
            }),
          ),
          api_key: Type.Optional(
            Type.String({ description: 'Identifica al cliente en el servicio' }),
          ),
          code: Type.Optional(
            Type.String({
              description: 'Nombre de la entidad. El listado completo está disponible con GET',
            }),
          ),
          contract_code: Type.Optional(
            Type.String({
              description:
                'Solo necesario cuando el usuario puede acceder a más de un contrato. El listado de contratos disponibles se obtiene al realizar una conexión con un usuario con opción a trabajar con varios contratos en su entidad (que al hacer login en su banca online ve como primera opción una pantalla de selección de contratos) y cuya llamada a la API no se le ha especificado un valor a contract_code',
            }),
          ),
          document_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('NIF'),
                Type.Literal('Pasaporte'),
                Type.Literal('Tarjeta de residencia'),
              ],
              {
                description:
                  'Tipo de documento, requerido según la entidad. Si es requerido o no, está indicado en el listado de entidades. Ver definición.',
                examples: ['NIF'],
              },
            ),
          ),
          password: Type.Optional(Type.String({ description: 'Contraseña' })),
          second_password: Type.Optional(
            Type.String({ description: 'Segunda contraseña, requerida según la entidad.' }),
          ),
          token: Type.Optional(
            Type.String({
              description:
                'Valor para credenciales custodiadas, tokenizadas previamente mediante una llamada a este método con el valor de tokenize=true. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
            }),
          ),
          tokenize: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          user: Type.Optional(
            Type.String({
              description:
                'Usuario. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
