import { Elysia } from 'elysia'
import {
  AccountsSchema,
  CardsSchema,
  ContractsSchema,
  EntitiesSchema,
  EntityDataSchema,
  ErrorSchema,
  ErrorDetailSchema,
  OwnerSchema,
  PortfoliosSchema,
  PropertiesSchema,
  StatisticsSchema,
  UserInformationSchema,
} from '../../components/schemas'
import { EntitiesModel } from './model'

export const entities = new Elysia()
  .model({
    Accounts: AccountsSchema,
    Cards: CardsSchema,
    Contracts: ContractsSchema,
    Entities: EntitiesSchema,
    EntityData: EntityDataSchema,
    Error: ErrorSchema,
    ErrorDetail: ErrorDetailSchema,
    Owner: OwnerSchema,
    Portfolios: PortfoliosSchema,
    Properties: PropertiesSchema,
    Statistics: StatisticsSchema,
    UserInformation: UserInformationSchema,
  })
  .get('/entities', () => { throw new Error('Not implemented') }, {
    response: {
      200: EntitiesModel.getEntitiesResponse200,
      400: EntitiesModel.getEntitiesResponse400,
    },
    detail: {
      tags: ['entity-data'],
      summary: 'Obtiene el listado de entidades soportadas',
      description:
        'Obtiene el listado de entidades soportadas y la información necesaria para dibujar el formulario de login de la entidad.\n',
      operationId: 'getEntities',
    },
  })
  .post('/entities', ({ body }) => { throw new Error('Not implemented') }, {
    body: EntitiesModel.postEntitiesBody,
    response: {
      200: EntitiesModel.postEntitiesResponse200,
      400: EntitiesModel.postEntitiesResponse400,
    },
    detail: {
      tags: ['entity-data'],
      summary: 'Obtiene los activos financieros y el detalle de su composición',
      description:
        'Obtiene los activos financieros y el detalle de su composición de carteras de inversión compuestas por acciones o fondos, tarjetas de crédito, seguros y préstamos. Incluye información de titularidad de cada uno de los activos así como identificadores únicos que facilitan el tratamiento del dato. Es posible obtener datos Mock. Consulte con el equipo técnico cómo hacerlo.\n',
      operationId: 'postEntities',
    },
  })
