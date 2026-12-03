import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OwnerSchema = v.object({
  ID: v.pipe(v.string(), v.metadata({ examples: ['12345678Z'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['LUIS GARCIA BAQUERO'] })),
  role: v.pipe(
    v.picklist([
      'owner',
      'co-owner',
      'legal representative',
      'administrator',
      'attorney-in-fact',
      'authorised',
    ]),
    v.metadata({ examples: ['owner'] }),
  ),
})

export type Owner = v.InferOutput<typeof OwnerSchema>

export const AccountsSchema = v.pipe(
  v.object({
    balances: v.partial(
      v.object({
        available: v.pipe(v.number(), v.metadata({ examples: [14302.07] })),
        current: v.pipe(v.number(), v.metadata({ examples: [14302.07] })),
      }),
    ),
    code: v.pipe(
      v.string(),
      v.description('Código IBAN sin espacios'),
      v.metadata({ examples: ['ES4914651234561234567890'] }),
    ),
    currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Cuenta NÓMINA'] })),
    owners: OwnerSchema,
    transactions: v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.number(), v.metadata({ examples: [-1.1] })),
          balance: v.pipe(v.number(), v.metadata({ examples: [14302.07] })),
          description: v.pipe(v.string(), v.metadata({ examples: ['Pago en TELPARK MADRID ES'] })),
          operation_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-12-30'] }),
          ),
          uuid: v.pipe(
            v.string(),
            v.metadata({ examples: ['d0c2ea4c072cf4d7b0fd494d7728260d736e6b25'] }),
          ),
          value_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2022-12-30'] }),
          ),
        }),
      ),
    ),
    uuid: v.pipe(
      v.string(),
      v.metadata({ examples: ['8076932f04f73e27fe608fee4d12fca8708dec8c'] }),
    ),
  }),
  v.description(
    'Cuentas bancarias. En cuentas europeas, solamente activado cuando el cliente de Wealth Reader cuenta con licencia PSD2',
  ),
)

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const CardsSchema = v.pipe(
  v.object({
    anual_interest: v.optional(v.pipe(v.number(), v.metadata({ examples: [17.48] }))),
    balances: v.partial(
      v.object({
        available: v.pipe(v.number(), v.metadata({ examples: [3980] })),
        disposed: v.pipe(v.number(), v.metadata({ examples: [20] })),
        limit: v.pipe(v.number(), v.metadata({ examples: [4000] })),
      }),
    ),
    code: v.pipe(
      v.string(),
      v.description('Numeración con ofuscación PCI compliance'),
      v.metadata({ examples: ['516097********1234'] }),
    ),
    currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
    linked_account: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['ES4021005321592566566159'] })),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Tarjeta Crédito'] })),
    next_payment_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-05'] }),
      ),
    ),
    owner: v.optional(OwnerSchema),
    status: v.optional(
      v.pipe(v.picklist(['active', 'inactive', 'cancelled']), v.metadata({ examples: ['active'] })),
    ),
    subtype: v.pipe(
      v.picklist(['credit', 'debit', 'prepaid']),
      v.metadata({ examples: ['credit'] }),
    ),
    tae: v.optional(v.pipe(v.number(), v.metadata({ examples: [18.95] }))),
    transactions: v.optional(
      v.object({
        amount: v.pipe(v.number(), v.metadata({ examples: [-20] })),
        description: v.pipe(
          v.string(),
          v.metadata({ examples: ['Pago en AMZN MKTP ES123CM0ZM4'] }),
        ),
        settled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indica si es un movimiento perteneciente a un extracto diferente del periodo de facturación actual',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        uuid: v.pipe(
          v.string(),
          v.metadata({ examples: ['78ceedca9cd9d2f2bfbb2439795ab6a1fcefc12b'] }),
        ),
        value_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2022-12-28'] }),
        ),
      }),
    ),
    uuid: v.pipe(
      v.string(),
      v.metadata({ examples: ['aefd89eade0a6a09d9b8eab4c22da6a6a37632e6'] }),
    ),
  }),
  v.description('Tarjetas de crédito, débito y prepago'),
)

export type Cards = v.InferOutput<typeof CardsSchema>

export const ContractsSchema = v.pipe(
  v.object({
    contract_id: v.pipe(
      v.string(),
      v.description(
        'Identificador único del contrato. Valor a indicar para seleccionar el contrato al que se desea acceder',
      ),
      v.metadata({ examples: ['B12345678'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'Descripción que acompaña al contract_id. Normalmente será el nombre de la sociedad o persona titular del contrato',
      ),
      v.metadata({ examples: ['WEALTH READER S.L.'] }),
    ),
  }),
  v.description(
    'Solamente estará informado cuando el valor de code sea 2020 (usuario multicontrato)',
  ),
)

export type Contracts = v.InferOutput<typeof ContractsSchema>

export const StatisticsSchema = v.object({
  SESSION: v.pipe(
    v.string(),
    v.description(
      'Guarda siempre este valor, tanto si la conexión es correcta como si no. Es necesario para obtener soporte',
    ),
    v.metadata({ examples: ['3463754e3540884'] }),
  ),
  execution_time: v.pipe(
    v.number(),
    v.description('Duración de la ejecución'),
    v.metadata({ examples: [0.958119869232178] }),
  ),
  operation_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'El valor vendrá indicado cuando se haya invocado a la API a través del Widget que proporciona Wealth Reader. Para saber más sobre este tipo de integración, visita: https://docs-es.wealthreader.com/',
      ),
      v.metadata({ examples: ['1827C79229'] }),
    ),
  ),
  token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'El valor vendrá indicado cuando se ha pedido la custodia de credenciales con la opción tokenize=true',
      ),
      v.metadata({ examples: ['FRJ0mHlaqZwLzu'] }),
    ),
  ),
})

export type Statistics = v.InferOutput<typeof StatisticsSchema>

export const EntitiesSchema = v.pipe(
  v.looseObject({
    bic: v.optional(
      v.pipe(
        v.string(),
        v.description('Código BIC. Solamente está indicado cuando la entidad es un banco'),
        v.metadata({ examples: ['BMARES2M'] }),
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description('El código de la institución'),
      v.metadata({ examples: ['bancamarch'] }),
    ),
    inputs: v.partial(
      v.object({
        document_type: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                "Nombre del campo. Al ser el campo 'tipo de documento' un listado de valores desplegables, este string es un listado de valores separados por punto y coma",
              ),
              v.metadata({ examples: ['DNI;Pasaporte'] }),
            ),
            placeholder: v.pipe(
              v.string(),
              v.description(
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              ),
              v.metadata({ examples: [''] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Indica si el campo es requerido'),
              v.metadata({ examples: [0] }),
            ),
            validation_rule: v.pipe(
              v.string(),
              v.description('Indica el tipo de dato que acepta este campo'),
              v.metadata({ examples: [''] }),
            ),
          }),
        ),
        password: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Nombre del campo'),
              v.metadata({ examples: ['Clave de acceso'] }),
            ),
            placeholder: v.pipe(
              v.string(),
              v.description(
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              ),
              v.metadata({ examples: [''] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Indica si el campo es requerido'),
              v.metadata({ examples: [1] }),
            ),
            validation_rule: v.pipe(
              v.string(),
              v.description('Indica el tipo de dato que acepta este campo'),
              v.metadata({ examples: ["type='password'"] }),
            ),
          }),
        ),
        second_password: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Indica el tipo de dato que acepta este campo'),
              v.metadata({ examples: [''] }),
            ),
            placeholder: v.pipe(
              v.string(),
              v.description(
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              ),
              v.metadata({ examples: [''] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Indica si el campo es requerido'),
              v.metadata({ examples: [0] }),
            ),
            validation_rule: v.pipe(
              v.string(),
              v.description('The validation rule for the field'),
              v.metadata({ examples: [''] }),
            ),
          }),
        ),
        user: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Nombre del campo'),
              v.metadata({ examples: ['Nombre de usuario'] }),
            ),
            placeholder: v.pipe(
              v.string(),
              v.description(
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              ),
              v.metadata({ examples: ['Email'] }),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Indica si el campo es requerido'),
              v.metadata({ examples: [1] }),
            ),
            validation_rule: v.pipe(
              v.string(),
              v.description('Indica el tipo de dato que acepta este campo'),
              v.metadata({ examples: ["type='email'"] }),
            ),
          }),
        ),
      }),
    ),
    logo: v.pipe(
      v.string(),
      v.description('Logotipo'),
      v.metadata({ examples: ['https://cdn.wealthreader.com/bancamarch.svg'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The nombre de la institución'),
      v.metadata({ examples: ['Bancamarch'] }),
    ),
    statistics: v.optional(StatisticsSchema),
  }),
  v.check((input) => ['statictics'].every((key) => key in input)),
)

export type Entities = v.InferOutput<typeof EntitiesSchema>

export const PortfoliosSchema = v.pipe(
  v.object({
    annualized_volatility: v.pipe(
      v.number(),
      v.description('El valor será 0 cuando la entidad no lo proporcione'),
      v.metadata({ examples: [0] }),
    ),
    code: v.pipe(v.string(), v.metadata({ examples: ['1465010091400123456789'] })),
    composition: v.pipe(
      v.partial(
        v.object({
          DGS: v.pipe(
            v.string(),
            v.description('Valor indicado siempre que la cartera sea subtype: pension-plans'),
            v.metadata({ examples: ['F0062'] }),
          ),
          DGS_description: v.pipe(
            v.string(),
            v.description('Valor indicado siempre que la cartera sea subtype: pension-plans'),
            v.metadata({ examples: ['ABANCA EMPLEO, FONDO DE PENSIONES'] }),
          ),
          ISIN: v.pipe(
            v.string(),
            v.description('Valor indicado siempre que la cartera sea subtype: funds o stocks'),
            v.metadata({ examples: ['ES0152743003'] }),
          ),
          ISIN_description: v.pipe(
            v.string(),
            v.description('Valor indicado siempre que la cartera sea subtype: funds o stocks'),
            v.metadata({ examples: ['Fondo Dinámico'] }),
          ),
          currency: v.pipe(
            v.string(),
            v.description('Divisa en codificación ISO 4217'),
            v.metadata({ examples: ['EUR'] }),
          ),
          price: v.pipe(
            v.number(),
            v.description('Precio actual'),
            v.metadata({ examples: [14.5577] }),
          ),
          shares: v.pipe(
            v.number(),
            v.description('Participaciones'),
            v.metadata({ examples: [225.0077] }),
          ),
          total_amount: v.pipe(
            v.number(),
            v.description('Importe total'),
            v.metadata({ examples: [3275.6] }),
          ),
          weighting: v.pipe(
            v.number(),
            v.description('Peso con respecto al resto de la composición de la cartera'),
            v.metadata({ examples: [100] }),
          ),
        }),
      ),
      v.description('Composición de la cartera'),
    ),
    contracting_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2016-04-27'] }),
    ),
    contributions: v.pipe(v.number(), v.metadata({ examples: [3019.33] })),
    currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
    linked_account: v.pipe(
      v.string(),
      v.description(
        'Código IBAN sin espacios. El valor será not-provided cuando la entidad no lo proporcione',
      ),
      v.metadata({ examples: ['ES4021005321592566566159'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Fondo Dinámico'] })),
    owners: OwnerSchema,
    subtype: v.pipe(
      v.picklist(['funds', 'stocks', 'pension-plans']),
      v.metadata({ examples: ['funds'] }),
    ),
    total_value: v.pipe(v.number(), v.metadata({ examples: [3275.6] })),
    transactions: v.union([
      v.partial(v.object({ ISIN: v.string() })),
      v.partial(v.object({ DGS: v.string() })),
    ]),
    uuid: v.pipe(
      v.string(),
      v.description('Identificador único asignado por Wealth Reader'),
      v.metadata({ examples: ['05e4563f5bbf2d06efd0a29ebe7edbbb4e1bff63'] }),
    ),
    weighted_return: v.pipe(v.number(), v.metadata({ examples: [8.49] })),
    withholdings: v.pipe(v.number(), v.metadata({ examples: [0] })),
    yield: v.pipe(v.number(), v.metadata({ examples: [256.27] })),
  }),
  v.description('Carteras de acciones, fondos y planes de pensiones'),
)

export type Portfolios = v.InferOutput<typeof PortfoliosSchema>

export const PropertiesSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Referencia catastral')),
    currency: v.string(),
    description: v.optional(v.string()),
    historic_prices: v.array(
      v.partial(
        v.object({
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          price: v.number(),
        }),
      ),
    ),
    purpose: v.optional(v.string()),
    trading_price: v.number(),
    trading_year: v.number(),
    uuid: v.string(),
  }),
  v.description('Activos inmobiliarios'),
)

export type Properties = v.InferOutput<typeof PropertiesSchema>

export const UserInformationSchema = v.pipe(
  v.object({
    ID: v.pipe(v.string(), v.metadata({ examples: ['12345678Z'] })),
    address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['CALLE BAILEN 41 1A'] }))),
    birth_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['1980-09-26'] }),
      ),
    ),
    birth_place: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SEVILLA'] }))),
    cell_phone: v.optional(
      v.pipe(
        v.string(),
        v.description('Número de teléfono con el prefijo internacional, sin espacios'),
        v.metadata({ examples: ['+34666123456'] }),
      ),
    ),
    city: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MADRID'] }))),
    country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPAIN'] }))),
    email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['lgarcia@gmail.com'] }))),
    gender: v.optional(v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] }))),
    job: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'El valor aquí es muy variable de una entidad a otra: de indicar solamente si es cuenta propia o cuenta ajena a indicar el tipo de profesión',
        ),
        v.metadata({ examples: ['CUENTA PROPIA'] }),
      ),
    ),
    marital_status: v.optional(
      v.pipe(v.picklist(['single', 'married']), v.metadata({ examples: ['married'] })),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['LUIS GARCIA BAQUERO'] })),
    postal_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['28005'] }))),
  }),
  v.description('Información relativa a la persona que hace login'),
)

export type UserInformation = v.InferOutput<typeof UserInformationSchema>

export const EntityDataSchema = v.union([
  v.partial(v.object({ portfolios: v.array(v.any()) })),
  v.partial(v.object({ accounts: v.array(v.any()) })),
  v.partial(v.object({ cards: v.array(v.any()) })),
  v.partial(v.object({ properties: v.array(v.any()) })),
])

export type EntityData = v.InferOutput<typeof EntityDataSchema>

export const ErrorDetailSchema = v.object({
  code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'El código indica la familia del error. Por ejemplo, de 2000 a 2999 indican problemas en el login. Cada código de error debe tratarse de forma diferente. Por ejemplo, si el código indica "Login incorrecto", no se debe reintentar la llamada; si el código indica "entidad en mantenimiento" sí se puede reintentar más tarde. Puedes obtener el listado completo en el método error-codes.',
    ),
    v.metadata({ examples: [1000] }),
  ),
  contracts: v.optional(ContractsSchema),
  message: v.pipe(
    v.string(),
    v.description(
      'Texto en el idioma de la entidad. Es seguro mostrárselo al usuario y en muchos casos le ayudará a corregir el error',
    ),
    v.metadata({ examples: ['Login incorrecto'] }),
  ),
})

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.object({
  error: ErrorDetailSchema,
  statistics: StatisticsSchema,
  success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorCodesSchema = v.pipe(
  v.looseObject({
    code: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Código de error'),
        v.metadata({ examples: [2] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Descripción del error'),
        v.metadata({ examples: ['Llamada incorrecta'] }),
      ),
    ),
    how_to_proceed: v.optional(
      v.pipe(
        v.string(),
        v.description('Cómo actuar cuando se obtiene este código de error'),
        v.metadata({
          examples: [
            'El texto recibido en "message" detallará el motivo del error. Por ejemplo, "El parámetro "api_key" es obligatorio".',
          ],
        }),
      ),
    ),
    possible_reasons: v.optional(
      v.pipe(
        v.string(),
        v.description('Posibles causas del error'),
        v.metadata({
          examples: [
            'Alguno de los parámetros requeridos no se ha enviado o se ha enviado en un formato incorrecto',
          ],
        }),
      ),
    ),
  }),
  v.check((input) => ['name'].every((key) => key in input)),
)

export type ErrorCodes = v.InferOutput<typeof ErrorCodesSchema>

export const getEntitiesHandler = defineHandler({ response: v.array(EntitiesSchema) })

export const postEntitiesHandler = defineHandler({
  form: v.object({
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
    api_key: v.optional(v.pipe(v.string(), v.description('Identifica al cliente en el servicio'))),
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
  response: v.array(EntityDataSchema),
})

export const getErrorCodesHandler = defineHandler({
  query: v.object({ lang: v.optional(v.picklist(['es', 'en']), 'es') }),
  response: v.array(ErrorCodesSchema),
})
