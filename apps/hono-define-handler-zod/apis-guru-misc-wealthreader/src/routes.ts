import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OwnerSchema = z.object({
  ID: z.string().meta({ examples: ['12345678Z'] }),
  name: z.string().meta({ examples: ['LUIS GARCIA BAQUERO'] }),
  role: z
    .enum([
      'owner',
      'co-owner',
      'legal representative',
      'administrator',
      'attorney-in-fact',
      'authorised',
    ])
    .meta({ examples: ['owner'] }),
})

export type Owner = z.infer<typeof OwnerSchema>

export const AccountsSchema = z
  .object({
    balances: z.object({
      available: z
        .number()
        .meta({ examples: [14302.07] })
        .exactOptional(),
      current: z
        .number()
        .meta({ examples: [14302.07] })
        .exactOptional(),
    }),
    code: z
      .string()
      .meta({ description: 'Código IBAN sin espacios', examples: ['ES4914651234561234567890'] }),
    currency: z.string().meta({ examples: ['EUR'] }),
    name: z.string().meta({ examples: ['Cuenta NÓMINA'] }),
    owners: OwnerSchema,
    transactions: z.array(
      z.object({
        amount: z
          .number()
          .meta({ examples: [-1.1] })
          .exactOptional(),
        balance: z
          .number()
          .meta({ examples: [14302.07] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Pago en TELPARK MADRID ES'] })
          .exactOptional(),
        operation_date: z.iso
          .date()
          .meta({ examples: ['2022-12-30'] })
          .exactOptional(),
        uuid: z
          .string()
          .meta({ examples: ['d0c2ea4c072cf4d7b0fd494d7728260d736e6b25'] })
          .exactOptional(),
        value_date: z.iso
          .date()
          .meta({ examples: ['2022-12-30'] })
          .exactOptional(),
      }),
    ),
    uuid: z.string().meta({ examples: ['8076932f04f73e27fe608fee4d12fca8708dec8c'] }),
  })
  .meta({
    description:
      'Cuentas bancarias. En cuentas europeas, solamente activado cuando el cliente de Wealth Reader cuenta con licencia PSD2',
  })

export type Accounts = z.infer<typeof AccountsSchema>

export const CardsSchema = z
  .object({
    anual_interest: z
      .number()
      .meta({ examples: [17.48] })
      .exactOptional(),
    balances: z.object({
      available: z
        .number()
        .meta({ examples: [3980] })
        .exactOptional(),
      disposed: z
        .number()
        .meta({ examples: [20] })
        .exactOptional(),
      limit: z
        .number()
        .meta({ examples: [4000] })
        .exactOptional(),
    }),
    code: z
      .string()
      .meta({
        description: 'Numeración con ofuscación PCI compliance',
        examples: ['516097********1234'],
      }),
    currency: z.string().meta({ examples: ['EUR'] }),
    linked_account: z
      .string()
      .meta({ examples: ['ES4021005321592566566159'] })
      .exactOptional(),
    name: z.string().meta({ examples: ['Tarjeta Crédito'] }),
    next_payment_date: z.iso
      .date()
      .meta({ examples: ['2023-01-05'] })
      .exactOptional(),
    owner: OwnerSchema.exactOptional(),
    status: z
      .enum(['active', 'inactive', 'cancelled'])
      .meta({ examples: ['active'] })
      .exactOptional(),
    subtype: z.enum(['credit', 'debit', 'prepaid']).meta({ examples: ['credit'] }),
    tae: z
      .number()
      .meta({ examples: [18.95] })
      .exactOptional(),
    transactions: z
      .object({
        amount: z.number().meta({ examples: [-20] }),
        description: z.string().meta({ examples: ['Pago en AMZN MKTP ES123CM0ZM4'] }),
        settled: z
          .boolean()
          .meta({
            description:
              'Indica si es un movimiento perteneciente a un extracto diferente del periodo de facturación actual',
            examples: [false],
          })
          .exactOptional(),
        uuid: z.string().meta({ examples: ['78ceedca9cd9d2f2bfbb2439795ab6a1fcefc12b'] }),
        value_date: z.iso.date().meta({ examples: ['2022-12-28'] }),
      })
      .exactOptional(),
    uuid: z.string().meta({ examples: ['aefd89eade0a6a09d9b8eab4c22da6a6a37632e6'] }),
  })
  .meta({ description: 'Tarjetas de crédito, débito y prepago' })

export type Cards = z.infer<typeof CardsSchema>

export const ContractsSchema = z
  .object({
    contract_id: z
      .string()
      .meta({
        description:
          'Identificador único del contrato. Valor a indicar para seleccionar el contrato al que se desea acceder',
        examples: ['B12345678'],
      }),
    description: z
      .string()
      .meta({
        description:
          'Descripción que acompaña al contract_id. Normalmente será el nombre de la sociedad o persona titular del contrato',
        examples: ['WEALTH READER S.L.'],
      }),
  })
  .meta({
    description:
      'Solamente estará informado cuando el valor de code sea 2020 (usuario multicontrato)',
  })

export type Contracts = z.infer<typeof ContractsSchema>

export const StatisticsSchema = z.object({
  SESSION: z
    .string()
    .meta({
      description:
        'Guarda siempre este valor, tanto si la conexión es correcta como si no. Es necesario para obtener soporte',
      examples: ['3463754e3540884'],
    }),
  execution_time: z
    .number()
    .meta({ description: 'Duración de la ejecución', examples: [0.958119869232178] }),
  operation_id: z
    .string()
    .meta({
      description:
        'El valor vendrá indicado cuando se haya invocado a la API a través del Widget que proporciona Wealth Reader. Para saber más sobre este tipo de integración, visita: https://docs-es.wealthreader.com/',
      examples: ['1827C79229'],
    })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description:
        'El valor vendrá indicado cuando se ha pedido la custodia de credenciales con la opción tokenize=true',
      examples: ['FRJ0mHlaqZwLzu'],
    })
    .exactOptional(),
})

export type Statistics = z.infer<typeof StatisticsSchema>

export const EntitiesSchema = z
  .looseObject({
    bic: z
      .string()
      .meta({
        description: 'Código BIC. Solamente está indicado cuando la entidad es un banco',
        examples: ['BMARES2M'],
      })
      .exactOptional(),
    code: z.string().meta({ description: 'El código de la institución', examples: ['bancamarch'] }),
    inputs: z.object({
      document_type: z
        .object({
          name: z
            .string()
            .meta({
              description:
                "Nombre del campo. Al ser el campo 'tipo de documento' un listado de valores desplegables, este string es un listado de valores separados por punto y coma",
              examples: ['DNI;Pasaporte'],
            })
            .exactOptional(),
          placeholder: z
            .string()
            .meta({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: [''],
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'Indica si el campo es requerido', examples: [0] })
            .exactOptional(),
          validation_rule: z
            .string()
            .meta({ description: 'Indica el tipo de dato que acepta este campo', examples: [''] })
            .exactOptional(),
        })
        .exactOptional(),
      password: z
        .object({
          name: z
            .string()
            .meta({ description: 'Nombre del campo', examples: ['Clave de acceso'] })
            .exactOptional(),
          placeholder: z
            .string()
            .meta({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: [''],
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'Indica si el campo es requerido', examples: [1] })
            .exactOptional(),
          validation_rule: z
            .string()
            .meta({
              description: 'Indica el tipo de dato que acepta este campo',
              examples: ["type='password'"],
            })
            .exactOptional(),
        })
        .exactOptional(),
      second_password: z
        .object({
          name: z
            .string()
            .meta({ description: 'Indica el tipo de dato que acepta este campo', examples: [''] })
            .exactOptional(),
          placeholder: z
            .string()
            .meta({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: [''],
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'Indica si el campo es requerido', examples: [0] })
            .exactOptional(),
          validation_rule: z
            .string()
            .meta({ description: 'The validation rule for the field', examples: [''] })
            .exactOptional(),
        })
        .exactOptional(),
      user: z
        .object({
          name: z
            .string()
            .meta({ description: 'Nombre del campo', examples: ['Nombre de usuario'] })
            .exactOptional(),
          placeholder: z
            .string()
            .meta({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: ['Email'],
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'Indica si el campo es requerido', examples: [1] })
            .exactOptional(),
          validation_rule: z
            .string()
            .meta({
              description: 'Indica el tipo de dato que acepta este campo',
              examples: ["type='email'"],
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    logo: z
      .string()
      .meta({ description: 'Logotipo', examples: ['https://cdn.wealthreader.com/bancamarch.svg'] }),
    name: z
      .string()
      .meta({ description: 'The nombre de la institución', examples: ['Bancamarch'] }),
    statistics: StatisticsSchema.exactOptional(),
  })
  .refine((val) => ['statictics'].every((key) => key in val))

export type Entities = z.infer<typeof EntitiesSchema>

export const PortfoliosSchema = z
  .object({
    annualized_volatility: z
      .number()
      .meta({ description: 'El valor será 0 cuando la entidad no lo proporcione', examples: [0] }),
    code: z.string().meta({ examples: ['1465010091400123456789'] }),
    composition: z
      .object({
        DGS: z
          .string()
          .meta({
            description: 'Valor indicado siempre que la cartera sea subtype: pension-plans',
            examples: ['F0062'],
          })
          .exactOptional(),
        DGS_description: z
          .string()
          .meta({
            description: 'Valor indicado siempre que la cartera sea subtype: pension-plans',
            examples: ['ABANCA EMPLEO, FONDO DE PENSIONES'],
          })
          .exactOptional(),
        ISIN: z
          .string()
          .meta({
            description: 'Valor indicado siempre que la cartera sea subtype: funds o stocks',
            examples: ['ES0152743003'],
          })
          .exactOptional(),
        ISIN_description: z
          .string()
          .meta({
            description: 'Valor indicado siempre que la cartera sea subtype: funds o stocks',
            examples: ['Fondo Dinámico'],
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'Divisa en codificación ISO 4217', examples: ['EUR'] })
          .exactOptional(),
        price: z
          .number()
          .meta({ description: 'Precio actual', examples: [14.5577] })
          .exactOptional(),
        shares: z
          .number()
          .meta({ description: 'Participaciones', examples: [225.0077] })
          .exactOptional(),
        total_amount: z
          .number()
          .meta({ description: 'Importe total', examples: [3275.6] })
          .exactOptional(),
        weighting: z
          .number()
          .meta({
            description: 'Peso con respecto al resto de la composición de la cartera',
            examples: [100],
          })
          .exactOptional(),
      })
      .meta({ description: 'Composición de la cartera' }),
    contracting_date: z.iso.date().meta({ examples: ['2016-04-27'] }),
    contributions: z.number().meta({ examples: [3019.33] }),
    currency: z.string().meta({ examples: ['EUR'] }),
    linked_account: z
      .string()
      .meta({
        description:
          'Código IBAN sin espacios. El valor será not-provided cuando la entidad no lo proporcione',
        examples: ['ES4021005321592566566159'],
      }),
    name: z.string().meta({ examples: ['Fondo Dinámico'] }),
    owners: OwnerSchema,
    subtype: z.enum(['funds', 'stocks', 'pension-plans']).meta({ examples: ['funds'] }),
    total_value: z.number().meta({ examples: [3275.6] }),
    transactions: z.xor([
      z.object({ ISIN: z.string().exactOptional() }),
      z.object({ DGS: z.string().exactOptional() }),
    ]),
    uuid: z
      .string()
      .meta({
        description: 'Identificador único asignado por Wealth Reader',
        examples: ['05e4563f5bbf2d06efd0a29ebe7edbbb4e1bff63'],
      }),
    weighted_return: z.number().meta({ examples: [8.49] }),
    withholdings: z.number().meta({ examples: [0] }),
    yield: z.number().meta({ examples: [256.27] }),
  })
  .meta({ description: 'Carteras de acciones, fondos y planes de pensiones' })

export type Portfolios = z.infer<typeof PortfoliosSchema>

export const PropertiesSchema = z
  .object({
    code: z.string().meta({ description: 'Referencia catastral' }),
    currency: z.string(),
    description: z.string().exactOptional(),
    historic_prices: z.array(
      z.object({ date: z.iso.date().exactOptional(), price: z.number().exactOptional() }),
    ),
    purpose: z.string().exactOptional(),
    trading_price: z.number(),
    trading_year: z.number(),
    uuid: z.string(),
  })
  .meta({ description: 'Activos inmobiliarios' })

export type Properties = z.infer<typeof PropertiesSchema>

export const UserInformationSchema = z
  .object({
    ID: z.string().meta({ examples: ['12345678Z'] }),
    address: z
      .string()
      .meta({ examples: ['CALLE BAILEN 41 1A'] })
      .exactOptional(),
    birth_date: z.iso
      .date()
      .meta({ examples: ['1980-09-26'] })
      .exactOptional(),
    birth_place: z
      .string()
      .meta({ examples: ['SEVILLA'] })
      .exactOptional(),
    cell_phone: z
      .string()
      .meta({
        description: 'Número de teléfono con el prefijo internacional, sin espacios',
        examples: ['+34666123456'],
      })
      .exactOptional(),
    city: z
      .string()
      .meta({ examples: ['MADRID'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ examples: ['SPAIN'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: ['lgarcia@gmail.com'] })
      .exactOptional(),
    gender: z
      .enum(['male', 'female'])
      .meta({ examples: ['male'] })
      .exactOptional(),
    job: z
      .string()
      .meta({
        description:
          'El valor aquí es muy variable de una entidad a otra: de indicar solamente si es cuenta propia o cuenta ajena a indicar el tipo de profesión',
        examples: ['CUENTA PROPIA'],
      })
      .exactOptional(),
    marital_status: z
      .enum(['single', 'married'])
      .meta({ examples: ['married'] })
      .exactOptional(),
    name: z.string().meta({ examples: ['LUIS GARCIA BAQUERO'] }),
    postal_code: z
      .string()
      .meta({ examples: ['28005'] })
      .exactOptional(),
  })
  .meta({ description: 'Información relativa a la persona que hace login' })

export type UserInformation = z.infer<typeof UserInformationSchema>

export const EntityDataSchema = z.union([
  z.object({ portfolios: z.array(z.any()).exactOptional() }),
  z.object({ accounts: z.array(z.any()).exactOptional() }),
  z.object({ cards: z.array(z.any()).exactOptional() }),
  z.object({ properties: z.array(z.any()).exactOptional() }),
])

export type EntityData = z.infer<typeof EntityDataSchema>

export const ErrorDetailSchema = z.object({
  code: z
    .int()
    .meta({
      description:
        'El código indica la familia del error. Por ejemplo, de 2000 a 2999 indican problemas en el login. Cada código de error debe tratarse de forma diferente. Por ejemplo, si el código indica "Login incorrecto", no se debe reintentar la llamada; si el código indica "entidad en mantenimiento" sí se puede reintentar más tarde. Puedes obtener el listado completo en el método error-codes.',
      examples: [1000],
    }),
  contracts: ContractsSchema.exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'Texto en el idioma de la entidad. Es seguro mostrárselo al usuario y en muchos casos le ayudará a corregir el error',
      examples: ['Login incorrecto'],
    }),
})

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z.object({
  error: ErrorDetailSchema,
  statistics: StatisticsSchema,
  success: z.boolean().meta({ examples: [false] }),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorCodesSchema = z
  .looseObject({
    code: z
      .int()
      .meta({ description: 'Código de error', examples: [2] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Descripción del error', examples: ['Llamada incorrecta'] })
      .exactOptional(),
    how_to_proceed: z
      .string()
      .meta({
        description: 'Cómo actuar cuando se obtiene este código de error',
        examples: [
          'El texto recibido en "message" detallará el motivo del error. Por ejemplo, "El parámetro "api_key" es obligatorio".',
        ],
      })
      .exactOptional(),
    possible_reasons: z
      .string()
      .meta({
        description: 'Posibles causas del error',
        examples: [
          'Alguno de los parámetros requeridos no se ha enviado o se ha enviado en un formato incorrecto',
        ],
      })
      .exactOptional(),
  })
  .refine((val) => ['name'].every((key) => key in val))

export type ErrorCodes = z.infer<typeof ErrorCodesSchema>

export const getEntitiesHandler = defineHandler({ response: z.array(EntitiesSchema) })

export const postEntitiesHandler = defineHandler({
  form: z.object({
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
      .meta({ description: 'Nombre de la entidad. El listado completo está disponible con GET' })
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
  response: z.array(EntityDataSchema),
})

export const getErrorCodesHandler = defineHandler({
  query: z.object({ lang: z.enum(['es', 'en']).default('es').exactOptional() }),
  response: z.array(ErrorCodesSchema),
})
