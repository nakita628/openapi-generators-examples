import { t } from 'elysia'

export const OwnerSchema = t.Object({
  ID: t.String({ example: '12345678Z' }),
  name: t.String({ example: 'LUIS GARCIA BAQUERO' }),
  role: t.UnionEnum(
    [
      'owner',
      'co-owner',
      'legal representative',
      'administrator',
      'attorney-in-fact',
      'authorised',
    ],
    { example: 'owner', default: undefined },
  ),
})

export const AccountsSchema = t.Array(t.Object({}), {
  description:
    'Cuentas bancarias. En cuentas europeas, solamente activado cuando el cliente de Wealth Reader cuenta con licencia PSD2',
})

export const CardsSchema = t.Array(t.Object({}), {
  description: 'Tarjetas de crédito, débito y prepago',
})

export const ContractsSchema = t.Array(t.Object({}), {
  description:
    'Solamente estará informado cuando el valor de code sea 2020 (usuario multicontrato)',
})

export const StatisticsSchema = t.Object({
  SESSION: t.String({
    example: '3463754e3540884',
    description:
      'Guarda siempre este valor, tanto si la conexión es correcta como si no. Es necesario para obtener soporte',
  }),
  execution_time: t.Number({ example: 0.958119869232178, description: 'Duración de la ejecución' }),
  operation_id: t.Optional(
    t.String({
      example: '1827C79229',
      description:
        'El valor vendrá indicado cuando se haya invocado a la API a través del Widget que proporciona Wealth Reader. Para saber más sobre este tipo de integración, visita: https://docs-es.wealthreader.com/',
    }),
  ),
  token: t.Optional(
    t.String({
      example: 'FRJ0mHlaqZwLzu',
      description:
        'El valor vendrá indicado cuando se ha pedido la custodia de credenciales con la opción tokenize=true',
    }),
  ),
})

export const EntitiesSchema = t.Array(t.Object({}))

export const PortfoliosSchema = t.Array(t.Object({}), {
  description: 'Carteras de acciones, fondos y planes de pensiones',
})

export const PropertiesSchema = t.Object(
  {
    code: t.String({ description: 'Referencia catastral' }),
    currency: t.String(),
    description: t.Optional(t.String()),
    historic_prices: t.Array(
      t.Object({ date: t.Optional(t.Date()), price: t.Optional(t.Number()) }),
    ),
    purpose: t.Optional(t.String()),
    trading_price: t.Number(),
    trading_year: t.Number(),
    uuid: t.String(),
  },
  { description: 'Activos inmobiliarios' },
)

export const UserInformationSchema = t.Object(
  {
    ID: t.String({ example: '12345678Z' }),
    address: t.Optional(t.String({ example: 'CALLE BAILEN 41 1A' })),
    birth_date: t.Optional(t.Date({ example: '1980-09-26' })),
    birth_place: t.Optional(t.String({ example: 'SEVILLA' })),
    cell_phone: t.Optional(
      t.String({
        example: '+34666123456',
        description: 'Número de teléfono con el prefijo internacional, sin espacios',
      }),
    ),
    city: t.Optional(t.String({ example: 'MADRID' })),
    country: t.Optional(t.String({ example: 'SPAIN' })),
    email: t.Optional(t.String({ example: 'lgarcia@gmail.com' })),
    gender: t.Optional(t.UnionEnum(['male', 'female'], { example: 'male', default: undefined })),
    job: t.Optional(
      t.String({
        example: 'CUENTA PROPIA',
        description:
          'El valor aquí es muy variable de una entidad a otra: de indicar solamente si es cuenta propia o cuenta ajena a indicar el tipo de profesión',
      }),
    ),
    marital_status: t.Optional(
      t.UnionEnum(['single', 'married'], { example: 'married', default: undefined }),
    ),
    name: t.String({ example: 'LUIS GARCIA BAQUERO' }),
    postal_code: t.Optional(t.String({ example: '28005' })),
  },
  { description: 'Información relativa a la persona que hace login' },
)

export const EntityDataSchema = t.Union([
  t.Object({ portfolios: t.Optional(t.Array(t.Unknown())) }),
  t.Object({ accounts: t.Optional(t.Array(t.Unknown())) }),
  t.Object({ cards: t.Optional(t.Array(t.Unknown())) }),
  t.Object({ properties: t.Optional(t.Array(t.Unknown())) }),
])

export const ErrorDetailSchema = t.Object({
  code: t.Integer({
    format: 'unsigned',
    maximum: 9007199254740991,
    example: 1000,
    description:
      'El código indica la familia del error. Por ejemplo, de 2000 a 2999 indican problemas en el login. Cada código de error debe tratarse de forma diferente. Por ejemplo, si el código indica "Login incorrecto", no se debe reintentar la llamada; si el código indica "entidad en mantenimiento" sí se puede reintentar más tarde. Puedes obtener el listado completo en el método error-codes.',
  }),
  contracts: t.Optional(ContractsSchema),
  message: t.String({
    example: 'Login incorrecto',
    description:
      'Texto en el idioma de la entidad. Es seguro mostrárselo al usuario y en muchos casos le ayudará a corregir el error',
  }),
})

export const ErrorSchema = t.Object({
  error: ErrorDetailSchema,
  statistics: StatisticsSchema,
  success: t.Boolean({ example: false }),
})

export const ErrorCodesSchema = t.Object({
  code: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Código de error' }),
  ),
  description: t.Optional(
    t.String({ example: 'Llamada incorrecta', description: 'Descripción del error' }),
  ),
  how_to_proceed: t.Optional(
    t.String({
      example:
        'El texto recibido en "message" detallará el motivo del error. Por ejemplo, "El parámetro "api_key" es obligatorio".',
      description: 'Cómo actuar cuando se obtiene este código de error',
    }),
  ),
  possible_reasons: t.Optional(
    t.String({
      example:
        'Alguno de los parámetros requeridos no se ha enviado o se ha enviado en un formato incorrecto',
      description: 'Posibles causas del error',
    }),
  ),
})
