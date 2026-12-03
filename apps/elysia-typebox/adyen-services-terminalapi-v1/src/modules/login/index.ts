import { Elysia } from 'elysia'
import {
  CustomerOrderReqSchema,
  ErrorConditionSchema,
  GlobalStatusSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  POISoftwareSchema,
  POIStatusSchema,
  POISystemDataSchema,
  PrinterStatusSchema,
  ResponseSchema,
  ResultSchema,
  SaleSoftwareSchema,
  SaleTerminalDataSchema,
  TokenRequestedTypeSchema,
} from '../../components/schemas'
import { LoginModel } from './model'

export const login = new Elysia()
  .model({
    CustomerOrderReq: CustomerOrderReqSchema,
    ErrorCondition: ErrorConditionSchema,
    GlobalStatus: GlobalStatusSchema,
    LoginRequest: LoginRequestSchema,
    LoginResponse: LoginResponseSchema,
    POISoftware: POISoftwareSchema,
    POIStatus: POIStatusSchema,
    POISystemData: POISystemDataSchema,
    PrinterStatus: PrinterStatusSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
    SaleSoftware: SaleSoftwareSchema,
    SaleTerminalData: SaleTerminalDataSchema,
    TokenRequestedType: TokenRequestedTypeSchema,
  })
  .post('/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginRequest',
    response: { 200: 'LoginResponse' },
    detail: {
      tags: [],
      summary: 'Login Request',
      description:
        'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
      operationId: 'postLogin',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
