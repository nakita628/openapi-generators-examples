import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const OwnerSchema = Schema.Struct({
  ID: Schema.String.annotate({ jsonSchemaExamples: ['12345678Z'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['LUIS GARCIA BAQUERO'] }),
  role: Schema.Literals([
    'owner',
    'co-owner',
    'legal representative',
    'administrator',
    'attorney-in-fact',
    'authorised',
  ]).annotate({ jsonSchemaExamples: ['owner'] }),
})

export type Owner = Schema.Schema.Type<typeof OwnerSchema>

export const AccountsSchema = Schema.Struct({
  balances: Schema.Struct({
    available: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14302.07] })),
    current: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14302.07] })),
  }),
  code: Schema.String.annotate({
    description: 'Código IBAN sin espacios',
    jsonSchemaExamples: ['ES4914651234561234567890'],
  }),
  currency: Schema.String.annotate({ jsonSchemaExamples: ['EUR'] }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Cuenta NÓMINA'] }),
  owners: OwnerSchema,
  transactions: Schema.Array(
    Schema.Struct({
      amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [-1.1] })),
      balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [14302.07] })),
      description: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Pago en TELPARK MADRID ES'] }),
      ),
      operation_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-12-30'] }),
      ),
      uuid: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['d0c2ea4c072cf4d7b0fd494d7728260d736e6b25'],
        }),
      ),
      value_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2022-12-30'] }),
      ),
    }),
  ),
  uuid: Schema.String.annotate({
    jsonSchemaExamples: ['8076932f04f73e27fe608fee4d12fca8708dec8c'],
  }),
}).annotate({
  description:
    'Cuentas bancarias. En cuentas europeas, solamente activado cuando el cliente de Wealth Reader cuenta con licencia PSD2',
})

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const CardsSchema = Schema.Struct({
  anual_interest: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [17.48] })),
  balances: Schema.Struct({
    available: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [3980] })),
    disposed: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
    limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [4000] })),
  }),
  code: Schema.String.annotate({
    description: 'Numeración con ofuscación PCI compliance',
    jsonSchemaExamples: ['516097********1234'],
  }),
  currency: Schema.String.annotate({ jsonSchemaExamples: ['EUR'] }),
  linked_account: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ES4021005321592566566159'] }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Tarjeta Crédito'] }),
  next_payment_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2023-01-05'] }),
  ),
  owner: Schema.optionalKey(OwnerSchema),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive', 'cancelled']).annotate({
      jsonSchemaExamples: ['active'],
    }),
  ),
  subtype: Schema.Literals(['credit', 'debit', 'prepaid']).annotate({
    jsonSchemaExamples: ['credit'],
  }),
  tae: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [18.95] })),
  transactions: Schema.optionalKey(
    Schema.Struct({
      amount: Schema.Number.annotate({ jsonSchemaExamples: [-20] }),
      description: Schema.String.annotate({
        jsonSchemaExamples: ['Pago en AMZN MKTP ES123CM0ZM4'],
      }),
      settled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indica si es un movimiento perteneciente a un extracto diferente del periodo de facturación actual',
          jsonSchemaExamples: [false],
        }),
      ),
      uuid: Schema.String.annotate({
        jsonSchemaExamples: ['78ceedca9cd9d2f2bfbb2439795ab6a1fcefc12b'],
      }),
      value_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2022-12-28'] }),
    }),
  ),
  uuid: Schema.String.annotate({
    jsonSchemaExamples: ['aefd89eade0a6a09d9b8eab4c22da6a6a37632e6'],
  }),
}).annotate({ description: 'Tarjetas de crédito, débito y prepago' })

export type Cards = Schema.Schema.Type<typeof CardsSchema>

export const ContractsSchema = Schema.Struct({
  contract_id: Schema.String.annotate({
    description:
      'Identificador único del contrato. Valor a indicar para seleccionar el contrato al que se desea acceder',
    jsonSchemaExamples: ['B12345678'],
  }),
  description: Schema.String.annotate({
    description:
      'Descripción que acompaña al contract_id. Normalmente será el nombre de la sociedad o persona titular del contrato',
    jsonSchemaExamples: ['WEALTH READER S.L.'],
  }),
}).annotate({
  description:
    'Solamente estará informado cuando el valor de code sea 2020 (usuario multicontrato)',
})

export type Contracts = Schema.Schema.Type<typeof ContractsSchema>

export const StatisticsSchema = Schema.Struct({
  SESSION: Schema.String.annotate({
    description:
      'Guarda siempre este valor, tanto si la conexión es correcta como si no. Es necesario para obtener soporte',
    jsonSchemaExamples: ['3463754e3540884'],
  }),
  execution_time: Schema.Number.annotate({
    description: 'Duración de la ejecución',
    jsonSchemaExamples: [0.958119869232178],
  }),
  operation_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'El valor vendrá indicado cuando se haya invocado a la API a través del Widget que proporciona Wealth Reader. Para saber más sobre este tipo de integración, visita: https://docs-es.wealthreader.com/',
      jsonSchemaExamples: ['1827C79229'],
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'El valor vendrá indicado cuando se ha pedido la custodia de credenciales con la opción tokenize=true',
      jsonSchemaExamples: ['FRJ0mHlaqZwLzu'],
    }),
  ),
})

export type Statistics = Schema.Schema.Type<typeof StatisticsSchema>

export const EntitiesSchema = Schema.StructWithRest(
  Schema.Struct({
    bic: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Código BIC. Solamente está indicado cuando la entidad es un banco',
        jsonSchemaExamples: ['BMARES2M'],
      }),
    ),
    code: Schema.String.annotate({
      description: 'El código de la institución',
      jsonSchemaExamples: ['bancamarch'],
    }),
    inputs: Schema.Struct({
      document_type: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Nombre del campo. Al ser el campo 'tipo de documento' un listado de valores desplegables, este string es un listado de valores separados por punto y coma",
              jsonSchemaExamples: ['DNI;Pasaporte'],
            }),
          ),
          placeholder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              jsonSchemaExamples: [''],
            }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indica si el campo es requerido',
              jsonSchemaExamples: [0],
            }),
          ),
          validation_rule: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indica el tipo de dato que acepta este campo',
              jsonSchemaExamples: [''],
            }),
          ),
        }),
      ),
      password: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Nombre del campo',
              jsonSchemaExamples: ['Clave de acceso'],
            }),
          ),
          placeholder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              jsonSchemaExamples: [''],
            }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indica si el campo es requerido',
              jsonSchemaExamples: [1],
            }),
          ),
          validation_rule: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indica el tipo de dato que acepta este campo',
              jsonSchemaExamples: ["type='password'"],
            }),
          ),
        }),
      ),
      second_password: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indica el tipo de dato que acepta este campo',
              jsonSchemaExamples: [''],
            }),
          ),
          placeholder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              jsonSchemaExamples: [''],
            }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indica si el campo es requerido',
              jsonSchemaExamples: [0],
            }),
          ),
          validation_rule: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The validation rule for the field',
              jsonSchemaExamples: [''],
            }),
          ),
        }),
      ),
      user: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Nombre del campo',
              jsonSchemaExamples: ['Nombre de usuario'],
            }),
          ),
          placeholder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              jsonSchemaExamples: ['Email'],
            }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indica si el campo es requerido',
              jsonSchemaExamples: [1],
            }),
          ),
          validation_rule: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indica el tipo de dato que acepta este campo',
              jsonSchemaExamples: ["type='email'"],
            }),
          ),
        }),
      ),
    }),
    logo: Schema.String.annotate({
      description: 'Logotipo',
      jsonSchemaExamples: ['https://cdn.wealthreader.com/bancamarch.svg'],
    }),
    name: Schema.String.annotate({
      description: 'The nombre de la institución',
      jsonSchemaExamples: ['Bancamarch'],
    }),
    statistics: Schema.optionalKey(StatisticsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['statictics'].every((key) => key in input)))

export type Entities = Schema.Schema.Type<typeof EntitiesSchema>

export const PortfoliosSchema = Schema.Struct({
  annualized_volatility: Schema.Number.annotate({
    description: 'El valor será 0 cuando la entidad no lo proporcione',
    jsonSchemaExamples: [0],
  }),
  code: Schema.String.annotate({ jsonSchemaExamples: ['1465010091400123456789'] }),
  composition: Schema.Struct({
    DGS: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Valor indicado siempre que la cartera sea subtype: pension-plans',
        jsonSchemaExamples: ['F0062'],
      }),
    ),
    DGS_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Valor indicado siempre que la cartera sea subtype: pension-plans',
        jsonSchemaExamples: ['ABANCA EMPLEO, FONDO DE PENSIONES'],
      }),
    ),
    ISIN: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Valor indicado siempre que la cartera sea subtype: funds o stocks',
        jsonSchemaExamples: ['ES0152743003'],
      }),
    ),
    ISIN_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Valor indicado siempre que la cartera sea subtype: funds o stocks',
        jsonSchemaExamples: ['Fondo Dinámico'],
      }),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Divisa en codificación ISO 4217',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    price: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Precio actual', jsonSchemaExamples: [14.5577] }),
    ),
    shares: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Participaciones', jsonSchemaExamples: [225.0077] }),
    ),
    total_amount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Importe total', jsonSchemaExamples: [3275.6] }),
    ),
    weighting: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Peso con respecto al resto de la composición de la cartera',
        jsonSchemaExamples: [100],
      }),
    ),
  }).annotate({ description: 'Composición de la cartera' }),
  contracting_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2016-04-27'] }),
  contributions: Schema.Number.annotate({ jsonSchemaExamples: [3019.33] }),
  currency: Schema.String.annotate({ jsonSchemaExamples: ['EUR'] }),
  linked_account: Schema.String.annotate({
    description:
      'Código IBAN sin espacios. El valor será not-provided cuando la entidad no lo proporcione',
    jsonSchemaExamples: ['ES4021005321592566566159'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['Fondo Dinámico'] }),
  owners: OwnerSchema,
  subtype: Schema.Literals(['funds', 'stocks', 'pension-plans']).annotate({
    jsonSchemaExamples: ['funds'],
  }),
  total_value: Schema.Number.annotate({ jsonSchemaExamples: [3275.6] }),
  transactions: Schema.Union([
    Schema.Struct({ ISIN: Schema.optionalKey(Schema.String) }),
    Schema.Struct({ DGS: Schema.optionalKey(Schema.String) }),
  ]),
  uuid: Schema.String.annotate({
    description: 'Identificador único asignado por Wealth Reader',
    jsonSchemaExamples: ['05e4563f5bbf2d06efd0a29ebe7edbbb4e1bff63'],
  }),
  weighted_return: Schema.Number.annotate({ jsonSchemaExamples: [8.49] }),
  withholdings: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
  yield: Schema.Number.annotate({ jsonSchemaExamples: [256.27] }),
}).annotate({ description: 'Carteras de acciones, fondos y planes de pensiones' })

export type Portfolios = Schema.Schema.Type<typeof PortfoliosSchema>

export const PropertiesSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'Referencia catastral' }),
  currency: Schema.String,
  description: Schema.optionalKey(Schema.String),
  historic_prices: Schema.Array(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      price: Schema.optionalKey(Schema.Number),
    }),
  ),
  purpose: Schema.optionalKey(Schema.String),
  trading_price: Schema.Number,
  trading_year: Schema.Number,
  uuid: Schema.String,
}).annotate({ description: 'Activos inmobiliarios' })

export type Properties = Schema.Schema.Type<typeof PropertiesSchema>

export const UserInformationSchema = Schema.Struct({
  ID: Schema.String.annotate({ jsonSchemaExamples: ['12345678Z'] }),
  address: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['CALLE BAILEN 41 1A'] }),
  ),
  birth_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['1980-09-26'] }),
  ),
  birth_place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SEVILLA'] })),
  cell_phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Número de teléfono con el prefijo internacional, sin espacios',
      jsonSchemaExamples: ['+34666123456'],
    }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MADRID'] })),
  country: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SPAIN'] })),
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['lgarcia@gmail.com'] })),
  gender: Schema.optionalKey(
    Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
  ),
  job: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'El valor aquí es muy variable de una entidad a otra: de indicar solamente si es cuenta propia o cuenta ajena a indicar el tipo de profesión',
      jsonSchemaExamples: ['CUENTA PROPIA'],
    }),
  ),
  marital_status: Schema.optionalKey(
    Schema.Literals(['single', 'married']).annotate({ jsonSchemaExamples: ['married'] }),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['LUIS GARCIA BAQUERO'] }),
  postal_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['28005'] })),
}).annotate({ description: 'Información relativa a la persona que hace login' })

export type UserInformation = Schema.Schema.Type<typeof UserInformationSchema>

export const EntityDataSchema = Schema.Union([
  Schema.Struct({ portfolios: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
  Schema.Struct({ accounts: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
  Schema.Struct({ cards: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
  Schema.Struct({ properties: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
])

export type EntityData = Schema.Schema.Type<typeof EntityDataSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'El código indica la familia del error. Por ejemplo, de 2000 a 2999 indican problemas en el login. Cada código de error debe tratarse de forma diferente. Por ejemplo, si el código indica "Login incorrecto", no se debe reintentar la llamada; si el código indica "entidad en mantenimiento" sí se puede reintentar más tarde. Puedes obtener el listado completo en el método error-codes.',
    jsonSchemaExamples: [1000],
  }),
  contracts: Schema.optionalKey(ContractsSchema),
  message: Schema.String.annotate({
    description:
      'Texto en el idioma de la entidad. Es seguro mostrárselo al usuario y en muchos casos le ayudará a corregir el error',
    jsonSchemaExamples: ['Login incorrecto'],
  }),
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  error: ErrorDetailSchema,
  statistics: StatisticsSchema,
  success: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorCodesSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Código de error',
        jsonSchemaExamples: [2],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Descripción del error',
        jsonSchemaExamples: ['Llamada incorrecta'],
      }),
    ),
    how_to_proceed: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Cómo actuar cuando se obtiene este código de error',
        jsonSchemaExamples: [
          'El texto recibido en "message" detallará el motivo del error. Por ejemplo, "El parámetro "api_key" es obligatorio".',
        ],
      }),
    ),
    possible_reasons: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Posibles causas del error',
        jsonSchemaExamples: [
          'Alguno de los parámetros requeridos no se ha enviado o se ha enviado en un formato incorrecto',
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['name'].every((key) => key in input)))

export type ErrorCodes = Schema.Schema.Type<typeof ErrorCodesSchema>

export const getEntitiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EntitiesSchema)),
})

export const postEntitiesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
        Schema.String.annotate({ description: 'Segunda contraseña, requerida según la entidad.' }),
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
  response: Schema.toStandardSchemaV1(Schema.Array(EntityDataSchema)),
})

export const getErrorCodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lang: Schema.Literals(['es', 'en']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('es')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ErrorCodesSchema)),
})
