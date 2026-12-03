import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateGUISessionAccessDetailsRequestSchema,
  CreateGUISessionAccessDetailsResultSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  ResourceNameSchema,
  SensitiveNonEmptyStringSchema,
  ServiceExceptionSchema,
  SessionSchema,
  SessionsSchema,
  StatusSchema,
  UnauthenticatedExceptionSchema,
  BooleanSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128CreateguisessionaccessdetailsModel } from './model'

export const xAmzTargetLightsail20161128Createguisessionaccessdetails = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateGUISessionAccessDetailsRequest: CreateGUISessionAccessDetailsRequestSchema,
    CreateGUISessionAccessDetailsResult: CreateGUISessionAccessDetailsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceName: ResourceNameSchema,
    SensitiveNonEmptyString: SensitiveNonEmptyStringSchema,
    ServiceException: ServiceExceptionSchema,
    Session: SessionSchema,
    Sessions: SessionsSchema,
    Status: StatusSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Boolean: BooleanSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.CreateGUISessionAccessDetails',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128CreateguisessionaccessdetailsModel.CreateGUISessionAccessDetailsHeaders,
      body: 'CreateGUISessionAccessDetailsRequest',
      response: {
        200: 'CreateGUISessionAccessDetailsResult',
        480: 'AccessDeniedException',
        481: 'InvalidInputException',
        482: 'NotFoundException',
        483: 'ServiceException',
        484: 'UnauthenticatedException',
      },
      detail: {
        tags: [],
        description:
          "<p>Creates two URLs that are used to access a virtual computer’s graphical user interface (GUI) session. The primary URL initiates a web-based NICE DCV session to the virtual computer's application. The secondary URL initiates a web-based NICE DCV session to the virtual computer's operating session. </p> <p>Use <code>StartGUISession</code> to open the session.</p>",
        operationId: 'CreateGUISessionAccessDetails',
      },
    },
  )
