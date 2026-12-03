import { Type, type Static } from 'typebox'

export const OwnerSchema = Type.Object(
  {
    ID: Type.String({ examples: ['12345678Z'] }),
    name: Type.String({ examples: ['LUIS GARCIA BAQUERO'] }),
    role: Type.Union(
      [
        Type.Literal('owner'),
        Type.Literal('co-owner'),
        Type.Literal('legal representative'),
        Type.Literal('administrator'),
        Type.Literal('attorney-in-fact'),
        Type.Literal('authorised'),
      ],
      { examples: ['owner'] },
    ),
  },
  { ref: 'owner' },
)

export type Owner = Static<typeof OwnerSchema>

export const AccountsSchema = Type.Object(
  {
    balances: Type.Object({
      available: Type.Optional(Type.Number({ examples: [14302.07] })),
      current: Type.Optional(Type.Number({ examples: [14302.07] })),
    }),
    code: Type.String({
      description: 'Código IBAN sin espacios',
      examples: ['ES4914651234561234567890'],
    }),
    currency: Type.String({ examples: ['EUR'] }),
    name: Type.String({ examples: ['Cuenta NÓMINA'] }),
    owners: OwnerSchema,
    transactions: Type.Array(
      Type.Object({
        amount: Type.Optional(Type.Number({ examples: [-1.1] })),
        balance: Type.Optional(Type.Number({ examples: [14302.07] })),
        description: Type.Optional(Type.String({ examples: ['Pago en TELPARK MADRID ES'] })),
        operation_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-12-30'] })),
        uuid: Type.Optional(
          Type.String({ examples: ['d0c2ea4c072cf4d7b0fd494d7728260d736e6b25'] }),
        ),
        value_date: Type.Optional(Type.String({ format: 'date', examples: ['2022-12-30'] })),
      }),
    ),
    uuid: Type.String({ examples: ['8076932f04f73e27fe608fee4d12fca8708dec8c'] }),
  },
  {
    ref: 'accounts',
    description:
      'Cuentas bancarias. En cuentas europeas, solamente activado cuando el cliente de Wealth Reader cuenta con licencia PSD2',
  },
)

export type Accounts = Static<typeof AccountsSchema>

export const CardsSchema = Type.Object(
  {
    anual_interest: Type.Optional(Type.Number({ examples: [17.48] })),
    balances: Type.Object({
      available: Type.Optional(Type.Number({ examples: [3980] })),
      disposed: Type.Optional(Type.Number({ examples: [20] })),
      limit: Type.Optional(Type.Number({ examples: [4000] })),
    }),
    code: Type.String({
      description: 'Numeración con ofuscación PCI compliance',
      examples: ['516097********1234'],
    }),
    currency: Type.String({ examples: ['EUR'] }),
    linked_account: Type.Optional(Type.String({ examples: ['ES4021005321592566566159'] })),
    name: Type.String({ examples: ['Tarjeta Crédito'] }),
    next_payment_date: Type.Optional(Type.String({ format: 'date', examples: ['2023-01-05'] })),
    owner: Type.Optional(OwnerSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('cancelled')], {
        examples: ['active'],
      }),
    ),
    subtype: Type.Union([Type.Literal('credit'), Type.Literal('debit'), Type.Literal('prepaid')], {
      examples: ['credit'],
    }),
    tae: Type.Optional(Type.Number({ examples: [18.95] })),
    transactions: Type.Optional(
      Type.Object({
        amount: Type.Number({ examples: [-20] }),
        description: Type.String({ examples: ['Pago en AMZN MKTP ES123CM0ZM4'] }),
        settled: Type.Optional(
          Type.Boolean({
            description:
              'Indica si es un movimiento perteneciente a un extracto diferente del periodo de facturación actual',
            examples: [false],
          }),
        ),
        uuid: Type.String({ examples: ['78ceedca9cd9d2f2bfbb2439795ab6a1fcefc12b'] }),
        value_date: Type.String({ format: 'date', examples: ['2022-12-28'] }),
      }),
    ),
    uuid: Type.String({ examples: ['aefd89eade0a6a09d9b8eab4c22da6a6a37632e6'] }),
  },
  { ref: 'cards', description: 'Tarjetas de crédito, débito y prepago' },
)

export type Cards = Static<typeof CardsSchema>

export const ContractsSchema = Type.Object(
  {
    contract_id: Type.String({
      description:
        'Identificador único del contrato. Valor a indicar para seleccionar el contrato al que se desea acceder',
      examples: ['B12345678'],
    }),
    description: Type.String({
      description:
        'Descripción que acompaña al contract_id. Normalmente será el nombre de la sociedad o persona titular del contrato',
      examples: ['WEALTH READER S.L.'],
    }),
  },
  {
    ref: 'contracts',
    description:
      'Solamente estará informado cuando el valor de code sea 2020 (usuario multicontrato)',
  },
)

export type Contracts = Static<typeof ContractsSchema>

export const StatisticsSchema = Type.Object(
  {
    SESSION: Type.String({
      description:
        'Guarda siempre este valor, tanto si la conexión es correcta como si no. Es necesario para obtener soporte',
      examples: ['3463754e3540884'],
    }),
    execution_time: Type.Number({
      description: 'Duración de la ejecución',
      examples: [0.958119869232178],
    }),
    operation_id: Type.Optional(
      Type.String({
        description:
          'El valor vendrá indicado cuando se haya invocado a la API a través del Widget que proporciona Wealth Reader. Para saber más sobre este tipo de integración, visita: https://docs-es.wealthreader.com/',
        examples: ['1827C79229'],
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'El valor vendrá indicado cuando se ha pedido la custodia de credenciales con la opción tokenize=true',
        examples: ['FRJ0mHlaqZwLzu'],
      }),
    ),
  },
  { ref: 'statistics' },
)

export type Statistics = Static<typeof StatisticsSchema>

export const EntitiesSchema = Type.Object(
  {
    bic: Type.Optional(
      Type.String({
        description: 'Código BIC. Solamente está indicado cuando la entidad es un banco',
        examples: ['BMARES2M'],
      }),
    ),
    code: Type.String({ description: 'El código de la institución', examples: ['bancamarch'] }),
    inputs: Type.Object({
      document_type: Type.Optional(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                "Nombre del campo. Al ser el campo 'tipo de documento' un listado de valores desplegables, este string es un listado de valores separados por punto y coma",
              examples: ['DNI;Pasaporte'],
            }),
          ),
          placeholder: Type.Optional(
            Type.String({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: [''],
            }),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Indica si el campo es requerido', examples: [0] }),
          ),
          validation_rule: Type.Optional(
            Type.String({
              description: 'Indica el tipo de dato que acepta este campo',
              examples: [''],
            }),
          ),
        }),
      ),
      password: Type.Optional(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Nombre del campo', examples: ['Clave de acceso'] }),
          ),
          placeholder: Type.Optional(
            Type.String({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: [''],
            }),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Indica si el campo es requerido', examples: [1] }),
          ),
          validation_rule: Type.Optional(
            Type.String({
              description: 'Indica el tipo de dato que acepta este campo',
              examples: ["type='password'"],
            }),
          ),
        }),
      ),
      second_password: Type.Optional(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description: 'Indica el tipo de dato que acepta este campo',
              examples: [''],
            }),
          ),
          placeholder: Type.Optional(
            Type.String({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: [''],
            }),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Indica si el campo es requerido', examples: [0] }),
          ),
          validation_rule: Type.Optional(
            Type.String({ description: 'The validation rule for the field', examples: [''] }),
          ),
        }),
      ),
      user: Type.Optional(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Nombre del campo', examples: ['Nombre de usuario'] }),
          ),
          placeholder: Type.Optional(
            Type.String({
              description:
                'Etiqueta dentro del campo que aporta información adicional sobre cómo rellenar la información',
              examples: ['Email'],
            }),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Indica si el campo es requerido', examples: [1] }),
          ),
          validation_rule: Type.Optional(
            Type.String({
              description: 'Indica el tipo de dato que acepta este campo',
              examples: ["type='email'"],
            }),
          ),
        }),
      ),
    }),
    logo: Type.String({
      description: 'Logotipo',
      examples: ['https://cdn.wealthreader.com/bancamarch.svg'],
    }),
    name: Type.String({ description: 'The nombre de la institución', examples: ['Bancamarch'] }),
    statistics: Type.Optional(StatisticsSchema),
    statictics: Type.Unknown(),
  },
  { ref: 'entities' },
)

export type Entities = Static<typeof EntitiesSchema>

export const PortfoliosSchema = Type.Object(
  {
    annualized_volatility: Type.Number({
      description: 'El valor será 0 cuando la entidad no lo proporcione',
      examples: [0],
    }),
    code: Type.String({ examples: ['1465010091400123456789'] }),
    composition: Type.Object(
      {
        DGS: Type.Optional(
          Type.String({
            description: 'Valor indicado siempre que la cartera sea subtype: pension-plans',
            examples: ['F0062'],
          }),
        ),
        DGS_description: Type.Optional(
          Type.String({
            description: 'Valor indicado siempre que la cartera sea subtype: pension-plans',
            examples: ['ABANCA EMPLEO, FONDO DE PENSIONES'],
          }),
        ),
        ISIN: Type.Optional(
          Type.String({
            description: 'Valor indicado siempre que la cartera sea subtype: funds o stocks',
            examples: ['ES0152743003'],
          }),
        ),
        ISIN_description: Type.Optional(
          Type.String({
            description: 'Valor indicado siempre que la cartera sea subtype: funds o stocks',
            examples: ['Fondo Dinámico'],
          }),
        ),
        currency: Type.Optional(
          Type.String({ description: 'Divisa en codificación ISO 4217', examples: ['EUR'] }),
        ),
        price: Type.Optional(Type.Number({ description: 'Precio actual', examples: [14.5577] })),
        shares: Type.Optional(
          Type.Number({ description: 'Participaciones', examples: [225.0077] }),
        ),
        total_amount: Type.Optional(
          Type.Number({ description: 'Importe total', examples: [3275.6] }),
        ),
        weighting: Type.Optional(
          Type.Number({
            description: 'Peso con respecto al resto de la composición de la cartera',
            examples: [100],
          }),
        ),
      },
      { description: 'Composición de la cartera' },
    ),
    contracting_date: Type.String({ format: 'date', examples: ['2016-04-27'] }),
    contributions: Type.Number({ examples: [3019.33] }),
    currency: Type.String({ examples: ['EUR'] }),
    linked_account: Type.String({
      description:
        'Código IBAN sin espacios. El valor será not-provided cuando la entidad no lo proporcione',
      examples: ['ES4021005321592566566159'],
    }),
    name: Type.String({ examples: ['Fondo Dinámico'] }),
    owners: OwnerSchema,
    subtype: Type.Union(
      [Type.Literal('funds'), Type.Literal('stocks'), Type.Literal('pension-plans')],
      { examples: ['funds'] },
    ),
    total_value: Type.Number({ examples: [3275.6] }),
    transactions: Type.Union([
      Type.Object({ ISIN: Type.Optional(Type.String()) }),
      Type.Object({ DGS: Type.Optional(Type.String()) }),
    ]),
    uuid: Type.String({
      description: 'Identificador único asignado por Wealth Reader',
      examples: ['05e4563f5bbf2d06efd0a29ebe7edbbb4e1bff63'],
    }),
    weighted_return: Type.Number({ examples: [8.49] }),
    withholdings: Type.Number({ examples: [0] }),
    yield: Type.Number({ examples: [256.27] }),
  },
  { ref: 'portfolios', description: 'Carteras de acciones, fondos y planes de pensiones' },
)

export type Portfolios = Static<typeof PortfoliosSchema>

export const PropertiesSchema = Type.Object(
  {
    code: Type.String({ description: 'Referencia catastral' }),
    currency: Type.String(),
    description: Type.Optional(Type.String()),
    historic_prices: Type.Array(
      Type.Object({
        date: Type.Optional(Type.String({ format: 'date' })),
        price: Type.Optional(Type.Number()),
      }),
    ),
    purpose: Type.Optional(Type.String()),
    trading_price: Type.Number(),
    trading_year: Type.Number(),
    uuid: Type.String(),
  },
  { ref: 'properties', description: 'Activos inmobiliarios' },
)

export type Properties = Static<typeof PropertiesSchema>

export const UserInformationSchema = Type.Object(
  {
    ID: Type.String({ examples: ['12345678Z'] }),
    address: Type.Optional(Type.String({ examples: ['CALLE BAILEN 41 1A'] })),
    birth_date: Type.Optional(Type.String({ format: 'date', examples: ['1980-09-26'] })),
    birth_place: Type.Optional(Type.String({ examples: ['SEVILLA'] })),
    cell_phone: Type.Optional(
      Type.String({
        description: 'Número de teléfono con el prefijo internacional, sin espacios',
        examples: ['+34666123456'],
      }),
    ),
    city: Type.Optional(Type.String({ examples: ['MADRID'] })),
    country: Type.Optional(Type.String({ examples: ['SPAIN'] })),
    email: Type.Optional(Type.String({ examples: ['lgarcia@gmail.com'] })),
    gender: Type.Optional(
      Type.Union([Type.Literal('male'), Type.Literal('female')], { examples: ['male'] }),
    ),
    job: Type.Optional(
      Type.String({
        description:
          'El valor aquí es muy variable de una entidad a otra: de indicar solamente si es cuenta propia o cuenta ajena a indicar el tipo de profesión',
        examples: ['CUENTA PROPIA'],
      }),
    ),
    marital_status: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('married')], { examples: ['married'] }),
    ),
    name: Type.String({ examples: ['LUIS GARCIA BAQUERO'] }),
    postal_code: Type.Optional(Type.String({ examples: ['28005'] })),
  },
  { ref: 'user_information', description: 'Información relativa a la persona que hace login' },
)

export type UserInformation = Static<typeof UserInformationSchema>

export const EntityDataSchema = Type.Union(
  [
    Type.Object({ portfolios: Type.Optional(Type.Array(Type.Any())) }),
    Type.Object({ accounts: Type.Optional(Type.Array(Type.Any())) }),
    Type.Object({ cards: Type.Optional(Type.Array(Type.Any())) }),
    Type.Object({ properties: Type.Optional(Type.Array(Type.Any())) }),
  ],
  { ref: 'entity-data' },
)

export type EntityData = Static<typeof EntityDataSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Integer({
      description:
        'El código indica la familia del error. Por ejemplo, de 2000 a 2999 indican problemas en el login. Cada código de error debe tratarse de forma diferente. Por ejemplo, si el código indica "Login incorrecto", no se debe reintentar la llamada; si el código indica "entidad en mantenimiento" sí se puede reintentar más tarde. Puedes obtener el listado completo en el método error-codes.',
      examples: [1000],
    }),
    contracts: Type.Optional(ContractsSchema),
    message: Type.String({
      description:
        'Texto en el idioma de la entidad. Es seguro mostrárselo al usuario y en muchos casos le ayudará a corregir el error',
      examples: ['Login incorrecto'],
    }),
  },
  { ref: 'error-detail' },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    error: ErrorDetailSchema,
    statistics: StatisticsSchema,
    success: Type.Boolean({ examples: [false] }),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorCodesSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Código de error', examples: [2] })),
    description: Type.Optional(
      Type.String({ description: 'Descripción del error', examples: ['Llamada incorrecta'] }),
    ),
    how_to_proceed: Type.Optional(
      Type.String({
        description: 'Cómo actuar cuando se obtiene este código de error',
        examples: [
          'El texto recibido en "message" detallará el motivo del error. Por ejemplo, "El parámetro "api_key" es obligatorio".',
        ],
      }),
    ),
    possible_reasons: Type.Optional(
      Type.String({
        description: 'Posibles causas del error',
        examples: [
          'Alguno de los parámetros requeridos no se ha enviado o se ha enviado en un formato incorrecto',
        ],
      }),
    ),
    name: Type.Unknown(),
  },
  { ref: 'error-codes' },
)

export type ErrorCodes = Static<typeof ErrorCodesSchema>
