import { Elysia } from 'elysia'
import {
  AddressSchema,
  AmountSchema,
  AvatarSchema,
  BillingContractSubscriptionSchema,
  CardSchema,
  CardCountryPermissionSchema,
  CardPinAssignmentSchema,
  CardPrimaryAccountNumberSchema,
  CompanyEmployeeCardSchema,
  CompanyEmployeeSettingAdyenCardTransactionSchema,
  CustomerSchema,
  CustomerLimitSchema,
  ErrorSchema,
  ImageSchema,
  LabelUserSchema,
  NotificationFilterSchema,
  PointerSchema,
  RelationUserSchema,
  TaxResidentSchema,
  UboSchema,
  UserCompanySchema,
  UserCompanyNameListingSchema,
  UserCompanyReadSchema,
  UserCompanyUpdateSchema,
} from '../../components/schemas'
import { UserCompanyModel } from './model'

export const userCompany = new Elysia()
  .model({
    Address: AddressSchema,
    Amount: AmountSchema,
    Avatar: AvatarSchema,
    BillingContractSubscription: BillingContractSubscriptionSchema,
    Card: CardSchema,
    CardCountryPermission: CardCountryPermissionSchema,
    CardPinAssignment: CardPinAssignmentSchema,
    CardPrimaryAccountNumber: CardPrimaryAccountNumberSchema,
    CompanyEmployeeCard: CompanyEmployeeCardSchema,
    CompanyEmployeeSettingAdyenCardTransaction: CompanyEmployeeSettingAdyenCardTransactionSchema,
    Customer: CustomerSchema,
    CustomerLimit: CustomerLimitSchema,
    Error: ErrorSchema,
    Image: ImageSchema,
    LabelUser: LabelUserSchema,
    NotificationFilter: NotificationFilterSchema,
    Pointer: PointerSchema,
    RelationUser: RelationUserSchema,
    TaxResident: TaxResidentSchema,
    Ubo: UboSchema,
    UserCompany: UserCompanySchema,
    UserCompanyNameListing: UserCompanyNameListingSchema,
    UserCompanyRead: UserCompanyReadSchema,
    UserCompanyUpdate: UserCompanyUpdateSchema,
  })
  .get('/user-company/:user-companyID/name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserCompanyModel.List_all_Name_for_UserCompanyParams,
    headers: UserCompanyModel.List_all_Name_for_UserCompanyHeaders,
    response: {
      200: UserCompanyModel.List_all_Name_for_UserCompanyResponse200,
      400: UserCompanyModel.List_all_Name_for_UserCompanyResponse400,
    },
    detail: {
      tags: ['name'],
      description: 'Return all the known (trade) names for a specific user company.',
      operationId: 'List_all_Name_for_UserCompany',
    },
  })
  .get('/user-company/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserCompanyModel.READ_UserCompanyParams,
    headers: UserCompanyModel.READ_UserCompanyHeaders,
    response: { 200: 'UserCompanyRead', 400: UserCompanyModel.READ_UserCompanyResponse400 },
    detail: {
      tags: ['user-company'],
      description: 'Get a specific company.',
      operationId: 'READ_UserCompany',
    },
  })
  .put('/user-company/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserCompanyModel.UPDATE_UserCompanyParams,
    headers: UserCompanyModel.UPDATE_UserCompanyHeaders,
    body: 'UserCompany',
    response: { 200: 'UserCompanyUpdate', 400: UserCompanyModel.UPDATE_UserCompanyResponse400 },
    detail: {
      tags: ['user-company'],
      description: "Modify a specific company's data.",
      operationId: 'UPDATE_UserCompany',
    },
  })
