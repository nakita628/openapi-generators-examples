import { t, type UnwrapSchema } from 'elysia'
import { EntitiesSchema, EntityDataSchema, ErrorSchema } from '../../components/schemas'

export const EntitiesModel = {
  getEntitiesResponse200: t.Array(EntitiesSchema),
  getEntitiesResponse400: t.Array(ErrorSchema),
  postEntitiesBody: t.Object({
    OTP: t.Optional(
      t.String({
        description:
          'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación, si el tipo de desafío es OTP. Requiere la clave que la entidad le ha enviado al usario final',
      }),
    ),
    SESSION: t.Optional(
      t.String({
        description:
          'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación. Requiere el valor de SESSION obtenido en la primera petición',
      }),
    ),
    api_key: t.Optional(t.String({ description: 'Identifica al cliente en el servicio' })),
    code: t.Optional(
      t.String({
        description: 'Nombre de la entidad. El listado completo está disponible con GET',
      }),
    ),
    contract_code: t.Optional(
      t.String({
        description:
          'Solo necesario cuando el usuario puede acceder a más de un contrato. El listado de contratos disponibles se obtiene al realizar una conexión con un usuario con opción a trabajar con varios contratos en su entidad (que al hacer login en su banca online ve como primera opción una pantalla de selección de contratos) y cuya llamada a la API no se le ha especificado un valor a contract_code',
      }),
    ),
    document_type: t.Optional(
      t.UnionEnum(['NIF', 'Pasaporte', 'Tarjeta de residencia'], {
        example: 'NIF',
        description:
          'Tipo de documento, requerido según la entidad. Si es requerido o no, está indicado en el listado de entidades. Ver definición.',
        default: undefined,
      }),
    ),
    password: t.Optional(t.String({ description: 'Contraseña' })),
    second_password: t.Optional(
      t.String({ description: 'Segunda contraseña, requerida según la entidad.' }),
    ),
    token: t.Optional(
      t.String({
        description:
          'Valor para credenciales custodiadas, tokenizadas previamente mediante una llamada a este método con el valor de tokenize=true. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
      }),
    ),
    tokenize: t.Optional(
      t.BooleanString({
        description:
          'Indica si Wealth Reader debe custodiar los credenciales, de tal manera que incluído en el body de respuesta estará un token que permite conectar con la entidad sin necesidad de conocer los credenciales: document_type, user, password, second_password, contract_code',
        default: false,
      }),
    ),
    user: t.Optional(
      t.String({
        description:
          'Usuario. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
      }),
    ),
  }),
  postEntitiesResponse200: t.Array(EntityDataSchema),
  postEntitiesResponse400: t.Array(ErrorSchema),
} as const

export type EntitiesModel = {
  [k in keyof typeof EntitiesModel]: UnwrapSchema<(typeof EntitiesModel)[k]>
}
