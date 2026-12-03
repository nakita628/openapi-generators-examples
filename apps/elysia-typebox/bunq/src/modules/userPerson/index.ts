import { Elysia } from 'elysia'
import {
  AddressSchema,
  AmountSchema,
  AvatarSchema,
  CardSchema,
  CardCountryPermissionSchema,
  CardPinAssignmentSchema,
  CardPrimaryAccountNumberSchema,
  CompanyEmployeeCardSchema,
  CompanyEmployeeSettingAdyenCardTransactionSchema,
  ErrorSchema,
  ImageSchema,
  LabelUserSchema,
  NotificationFilterSchema,
  PointerSchema,
  RelationUserSchema,
  TaxResidentSchema,
  UserPersonSchema,
  UserPersonReadSchema,
  UserPersonUpdateSchema,
} from '../../components/schemas'
import { UserPersonModel } from './model'

export const userPerson = new Elysia()
  .model({
    Address: AddressSchema,
    Amount: AmountSchema,
    Avatar: AvatarSchema,
    Card: CardSchema,
    CardCountryPermission: CardCountryPermissionSchema,
    CardPinAssignment: CardPinAssignmentSchema,
    CardPrimaryAccountNumber: CardPrimaryAccountNumberSchema,
    CompanyEmployeeCard: CompanyEmployeeCardSchema,
    CompanyEmployeeSettingAdyenCardTransaction: CompanyEmployeeSettingAdyenCardTransactionSchema,
    Error: ErrorSchema,
    Image: ImageSchema,
    LabelUser: LabelUserSchema,
    NotificationFilter: NotificationFilterSchema,
    Pointer: PointerSchema,
    RelationUser: RelationUserSchema,
    TaxResident: TaxResidentSchema,
    UserPerson: UserPersonSchema,
    UserPersonRead: UserPersonReadSchema,
    UserPersonUpdate: UserPersonUpdateSchema,
  })
  .get('/user-person/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UserPersonModel.READ_UserPersonParams,
    headers: UserPersonModel.READ_UserPersonHeaders,
    response: { 200: 'UserPersonRead', 400: UserPersonModel.READ_UserPersonResponse400 },
    detail: {
      tags: ['user-person'],
      description: 'Get a specific person.',
      operationId: 'READ_UserPerson',
    },
  })
  .put('/user-person/:itemId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: UserPersonModel.UPDATE_UserPersonParams,
    headers: UserPersonModel.UPDATE_UserPersonHeaders,
    body: 'UserPerson',
    response: { 200: 'UserPersonUpdate', 400: UserPersonModel.UPDATE_UserPersonResponse400 },
    detail: {
      tags: ['user-person'],
      description: "Modify a specific person object's data.",
      operationId: 'UPDATE_UserPerson',
    },
  })
