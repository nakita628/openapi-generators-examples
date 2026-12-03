import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OwnerSchema = type({
  ID: 'string',
  name: 'string',
  role: "'owner' | 'co-owner' | 'legal representative' | 'administrator' | 'attorney-in-fact' | 'authorised'",
})

export type Owner = typeof OwnerSchema.infer

export const AccountsSchema = type({
  balances: type({ 'available?': 'number', 'current?': 'number' }),
  code: type('string').describe('Código IBAN sin espacios'),
  currency: 'string',
  name: 'string',
  owners: OwnerSchema,
  transactions: type(
    type({
      'amount?': 'number',
      'balance?': 'number',
      'description?': 'string',
      'operation_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'uuid?': 'string',
      'value_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
  ).array(),
  uuid: 'string',
}).describe(
  'Cuentas bancarias. En cuentas europeas, solamente activado cuando el cliente de Wealth Reader cuenta con licencia PSD2',
)

export type Accounts = typeof AccountsSchema.infer

export const CardsSchema = type({
  'anual_interest?': 'number',
  balances: type({ 'available?': 'number', 'disposed?': 'number', 'limit?': 'number' }),
  code: type('string').describe('Numeración con ofuscación PCI compliance'),
  currency: 'string',
  'linked_account?': 'string',
  name: 'string',
  'next_payment_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'owner?': OwnerSchema,
  'status?': "'active' | 'inactive' | 'cancelled'",
  subtype: "'credit' | 'debit' | 'prepaid'",
  'tae?': 'number',
  'transactions?': type({
    amount: 'number',
    description: 'string',
    'settled?': type('boolean').describe(
      'Indica si es un movimiento perteneciente a un extracto diferente del periodo de facturación actual',
    ),
    uuid: 'string',
    value_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  }),
  uuid: 'string',
}).describe('Tarjetas de crédito, débito y prepago')

export type Cards = typeof CardsSchema.infer

export const ContractsSchema = type({
  contract_id: type('string').describe(
    'Identificador único del contrato. Valor a indicar para seleccionar el contrato al que se desea acceder',
  ),
  description: type('string').describe(
    'Descripción que acompaña al contract_id. Normalmente será el nombre de la sociedad o persona titular del contrato',
  ),
}).describe('Solamente estará informado cuando el valor de code sea 2020 (usuario multicontrato)')

export type Contracts = typeof ContractsSchema.infer

export const StatisticsSchema = type({
  SESSION: type('string').describe(
    'Guarda siempre este valor, tanto si la conexión es correcta como si no. Es necesario para obtener soporte',
  ),
  execution_time: type('number').describe('Duración de la ejecución'),
  'operation_id?': type('string').describe(
    'El valor vendrá indicado cuando se haya invocado a la API a través del Widget que proporciona Wealth Reader. Para saber más sobre este tipo de integración, visita: https://docs-es.wealthreader.com/',
  ),
  'token?': type('string').describe(
    'El valor vendrá indicado cuando se ha pedido la custodia de credenciales con la opción tokenize=true',
  ),
})

export type Statistics = typeof StatisticsSchema.infer

export const EntitiesSchema = type({
  'bic?': type('string').describe(
    'Código BIC. Solamente está indicado cuando la entidad es un banco',
  ),
  code: type('string').describe('El código de la institución'),
  inputs: type({
    'document_type?': type({
      'name?': type('string').describe(
        "Nombre del campo. Al ser el campo 'tipo de documento' un listado de valores desplegables, este string es un listado de valores separados por punto y coma",
      ),
      'placeholder?': type('string').describe(
        'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
      ),
      'required?': type('boolean').describe('Indica si el campo es requerido'),
      'validation_rule?': type('string').describe('Indica el tipo de dato que acepta este campo'),
    }),
    'password?': type({
      'name?': type('string').describe('Nombre del campo'),
      'placeholder?': type('string').describe(
        'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
      ),
      'required?': type('boolean').describe('Indica si el campo es requerido'),
      'validation_rule?': type('string').describe('Indica el tipo de dato que acepta este campo'),
    }),
    'second_password?': type({
      'name?': type('string').describe('Indica el tipo de dato que acepta este campo'),
      'placeholder?': type('string').describe(
        'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
      ),
      'required?': type('boolean').describe('Indica si el campo es requerido'),
      'validation_rule?': type('string').describe('The validation rule for the field'),
    }),
    'user?': type({
      'name?': type('string').describe('Nombre del campo'),
      'placeholder?': type('string').describe(
        'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
      ),
      'required?': type('boolean').describe('Indica si el campo es requerido'),
      'validation_rule?': type('string').describe('Indica el tipo de dato que acepta este campo'),
    }),
  }),
  logo: type('string').describe('Logotipo'),
  name: type('string').describe('The nombre de la institución'),
  'statistics?': StatisticsSchema,
  statictics: 'unknown',
})

export type Entities = typeof EntitiesSchema.infer

export const PortfoliosSchema = type({
  annualized_volatility: type('number').describe(
    'El valor será 0 cuando la entidad no lo proporcione',
  ),
  code: 'string',
  composition: type({
    'DGS?': type('string').describe(
      'Valor indicado siempre que la cartera sea subtype: pension-plans',
    ),
    'DGS_description?': type('string').describe(
      'Valor indicado siempre que la cartera sea subtype: pension-plans',
    ),
    'ISIN?': type('string').describe(
      'Valor indicado siempre que la cartera sea subtype: funds o stocks',
    ),
    'ISIN_description?': type('string').describe(
      'Valor indicado siempre que la cartera sea subtype: funds o stocks',
    ),
    'currency?': type('string').describe('Divisa en codificación ISO 4217'),
    'price?': type('number').describe('Precio actual'),
    'shares?': type('number').describe('Participaciones'),
    'total_amount?': type('number').describe('Importe total'),
    'weighting?': type('number').describe(
      'Peso con respecto al resto de la composición de la cartera',
    ),
  }).describe('Composición de la cartera'),
  contracting_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  contributions: 'number',
  currency: 'string',
  linked_account: type('string').describe(
    'Código IBAN sin espacios. El valor será not-provided cuando la entidad no lo proporcione',
  ),
  name: 'string',
  owners: OwnerSchema,
  subtype: "'funds' | 'stocks' | 'pension-plans'",
  total_value: 'number',
  transactions: type(type({ 'ISIN?': 'string' })).or(type({ 'DGS?': 'string' })),
  uuid: type('string').describe('Identificador único asignado por Wealth Reader'),
  weighted_return: 'number',
  withholdings: 'number',
  yield: 'number',
}).describe('Carteras de acciones, fondos y planes de pensiones')

export type Portfolios = typeof PortfoliosSchema.infer

export const PropertiesSchema = type({
  code: type('string').describe('Referencia catastral'),
  currency: 'string',
  'description?': 'string',
  historic_prices: type(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'price?': 'number',
    }),
  ).array(),
  'purpose?': 'string',
  trading_price: 'number',
  trading_year: 'number',
  uuid: 'string',
}).describe('Activos inmobiliarios')

export type Properties = typeof PropertiesSchema.infer

export const UserInformationSchema = type({
  ID: 'string',
  'address?': 'string',
  'birth_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'birth_place?': 'string',
  'cell_phone?': type('string').describe(
    'Número de teléfono con el prefijo internacional, sin espacios',
  ),
  'city?': 'string',
  'country?': 'string',
  'email?': 'string',
  'gender?': "'male' | 'female'",
  'job?': type('string').describe(
    'El valor aquí es muy variable de una entidad a otra: de indicar solamente si es cuenta propia o cuenta ajena a indicar el tipo de profesión',
  ),
  'marital_status?': "'single' | 'married'",
  name: 'string',
  'postal_code?': 'string',
}).describe('Información relativa a la persona que hace login')

export type UserInformation = typeof UserInformationSchema.infer

export const EntityDataSchema = type(
  type(type(type({ 'portfolios?': 'unknown[]' })).or(type({ 'accounts?': 'unknown[]' }))).or(
    type({ 'cards?': 'unknown[]' }),
  ),
).or(type({ 'properties?': 'unknown[]' }))

export type EntityData = typeof EntityDataSchema.infer

export const ErrorDetailSchema = type({
  code: type('number.integer').describe(
    'El código indica la familia del error. Por ejemplo, de 2000 a 2999 indican problemas en el login. Cada código de error debe tratarse de forma diferente. Por ejemplo, si el código indica "Login incorrecto", no se debe reintentar la llamada; si el código indica "entidad en mantenimiento" sí se puede reintentar más tarde. Puedes obtener el listado completo en el método error-codes.',
  ),
  'contracts?': ContractsSchema,
  message: type('string').describe(
    'Texto en el idioma de la entidad. Es seguro mostrárselo al usuario y en muchos casos le ayudará a corregir el error',
  ),
})

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  error: ErrorDetailSchema,
  statistics: StatisticsSchema,
  success: 'boolean',
})

export type Error = typeof ErrorSchema.infer

export const ErrorCodesSchema = type({
  'code?': type('number.integer').describe('Código de error'),
  'description?': type('string').describe('Descripción del error'),
  'how_to_proceed?': type('string').describe('Cómo actuar cuando se obtiene este código de error'),
  'possible_reasons?': type('string').describe('Posibles causas del error'),
  name: 'unknown',
})

export type ErrorCodes = typeof ErrorCodesSchema.infer

export const getEntitiesHandler = defineHandler({
  response: { '~standard': type(EntitiesSchema).array()['~standard'] },
})

export const postEntitiesHandler = defineHandler({
  form: {
    '~standard': type({
      'OTP?': type('string').describe(
        'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación, si el tipo de desafío es OTP. Requiere la clave que la entidad le ha enviado al usario final',
      ),
      'SESSION?': type('string').describe(
        'Solo necesario cuando se esté completando la seguda petición de un login con 2 factores de autenticación. Requiere el valor de SESSION obtenido en la primera petición',
      ),
      'api_key?': type('string').describe('Identifica al cliente en el servicio'),
      'code?': type('string').describe(
        'Nombre de la entidad. El listado completo está disponible con GET',
      ),
      'contract_code?': type('string').describe(
        'Solo necesario cuando el usuario puede acceder a más de un contrato. El listado de contratos disponibles se obtiene al realizar una conexión con un usuario con opción a trabajar con varios contratos en su entidad (que al hacer login en su banca online ve como primera opción una pantalla de selección de contratos) y cuya llamada a la API no se le ha especificado un valor a contract_code',
      ),
      'document_type?': type("'NIF' | 'Pasaporte' | 'Tarjeta de residencia'").describe(
        'Tipo de documento, requerido según la entidad. Si es requerido o no, está indicado en el listado de entidades. Ver definición.',
      ),
      'password?': type('string').describe('Contraseña'),
      'second_password?': type('string').describe(
        'Segunda contraseña, requerida según la entidad.',
      ),
      'token?': type('string').describe(
        'Valor para credenciales custodiadas, tokenizadas previamente mediante una llamada a este método con el valor de tokenize=true. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
      ),
      'tokenize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Indica si Wealth Reader debe custodiar los credenciales, de tal manera que incluído en el body de respuesta estará un token que permite conectar con la entidad sin necesidad de conocer los credenciales: document_type, user, password, second_password, contract_code',
        ),
      'user?': type('string').describe(
        'Usuario. Están disponibles los siguientes usuarios Mock: MOCKDATA, respuesta OK; MOCKOTP, respuesta con desafío OTP; MOCKLOGINKO, respuesta con error de login',
      ),
    })['~standard'],
  },
  response: { '~standard': type(EntityDataSchema).array()['~standard'] },
})

export const getErrorCodesHandler = defineHandler({
  query: { '~standard': type({ 'lang?': "'es' | 'en'" })['~standard'] },
  response: { '~standard': type(ErrorCodesSchema).array()['~standard'] },
})
