import { Elysia } from 'elysia'
import {
  AddressSchema,
  AmountSchema,
  AvatarSchema,
  BillingContractSubscriptionSchema,
  BunqIdSchema,
  CustomerSchema,
  CustomerLimitSchema,
  ErrorSchema,
  ImageSchema,
  LabelUserSchema,
  NotificationFilterSchema,
  PointerSchema,
  RelationUserSchema,
  SessionServerSchema,
  SessionServerCreateSchema,
  SessionServerTokenSchema,
  TaxResidentSchema,
  UboSchema,
  UserApiKeySchema,
  UserApiKeyAnchoredUserSchema,
  UserCompanySchema,
  UserPaymentServiceProviderSchema,
  UserPersonSchema,
} from '../../components/schemas'
import { SessionServerModel } from './model'

export const sessionServer = new Elysia()
  .model({
    Address: AddressSchema,
    Amount: AmountSchema,
    Avatar: AvatarSchema,
    BillingContractSubscription: BillingContractSubscriptionSchema,
    BunqId: BunqIdSchema,
    Customer: CustomerSchema,
    CustomerLimit: CustomerLimitSchema,
    Error: ErrorSchema,
    Image: ImageSchema,
    LabelUser: LabelUserSchema,
    NotificationFilter: NotificationFilterSchema,
    Pointer: PointerSchema,
    RelationUser: RelationUserSchema,
    SessionServer: SessionServerSchema,
    SessionServerCreate: SessionServerCreateSchema,
    SessionServerToken: SessionServerTokenSchema,
    TaxResident: TaxResidentSchema,
    Ubo: UboSchema,
    UserApiKey: UserApiKeySchema,
    UserApiKeyAnchoredUser: UserApiKeyAnchoredUserSchema,
    UserCompany: UserCompanySchema,
    UserPaymentServiceProvider: UserPaymentServiceProviderSchema,
    UserPerson: UserPersonSchema,
  })
  .post('/session-server', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SessionServerModel.CREATE_SessionServerHeaders,
    body: 'SessionServer',
    response: {
      200: 'SessionServerCreate',
      400: SessionServerModel.CREATE_SessionServerResponse400,
    },
    detail: {
      tags: ['session-server'],
      description:
        'Create a new session for a DeviceServer. Provide the Installation token in the "X-Bunq-Client-Authentication" header. And don\'t forget to create the "X-Bunq-Client-Signature" header. The response contains a Session token that should be used for as the "X-Bunq-Client-Authentication" header for all future API calls. The ip address making this call needs to match the ip address bound to your API key.',
      operationId: 'CREATE_SessionServer',
    },
  })
