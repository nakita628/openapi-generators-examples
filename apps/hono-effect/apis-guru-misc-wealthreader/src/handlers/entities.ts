import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const entitiesHandler = new Hono()
  .get('/entities', (c) => { throw new Error('Not implemented') })
  .post(
    '/entities',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OTP: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación, si el tipo de desafío es OTP. Requiere la clave que la entidad le ha enviado al usario final',
            }),
          ),
          SESSION: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación. Requiere el valor de SESSION obtenido en la primera petición',
            }),
          ),
          api_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifica al cliente en el servicio' }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Nombre de la entidad. El listado completo está disponible con GET',
            }),
          ),
          contract_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Solo necesario cuando el usuario puede acceder a más de un contrato. El listado de contratos disponibles se obtiene al realizar una conexión con un usuario con opción a trabajar con varios contratos en su entidad (que al hacer login en su banca online ve como primera opción una pantalla de selección de contratos) y cuya llamada a la API no se le ha especificado un valor a contract_code',
            }),
          ),
          document_type: Schema.optionalKey(
            Schema.Literals(['NIF', 'Pasaporte', 'Tarjeta de residencia']).annotate({
              description:
                'Tipo de documento, requerido según la entidad. Si es requerido o no, está indicado en el listado de entidades. Ver definición.',
              jsonSchemaExamples: ['NIF'],
            }),
          ),
          password: Schema.optionalKey(Schema.String.annotate({ description: 'Contraseña' })),
          second_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Segunda contraseña, requerida según la entidad.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Valor para credenciales custodiadas, tokenizadas previamente mediante una llamada a este método con el valor de tokenize=true. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
            }),
          ),
          tokenize: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Indica si Wealth Reader debe custodiar los credenciales, de tal manera que incluído en el body de respuesta estará un token que permite conectar con la entidad sin necesidad de conocer los credenciales: document_type, user, password, second_password, contract_code',
            }),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Usuario. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
