import { Elysia } from 'elysia'
import {
  AddressTypeSchema,
  BusinessNameLifecycleStateSchema,
  ElectronicAddressTypeSchema,
  ErrorDetailsSchema,
  GenderSchema,
  LegalEntityTypeSchema,
  LicenseLifecycleStateSchema,
  LicenseTypeSchema,
  NameDirectionSchema,
  NamePrefixSchema,
  NameTypeSchema,
  NotFoundSchema,
  RegisteredIdentifierTypeSchema,
  ResourceIdSchema,
  RoleSchema,
  TypeSchema,
  UnauthenticatedSchema,
} from '../../components/schemas'
import { ClassificationsModel } from './model'

export const classifications = new Elysia()
  .model({
    AddressType: AddressTypeSchema,
    BusinessNameLifecycleState: BusinessNameLifecycleStateSchema,
    ElectronicAddressType: ElectronicAddressTypeSchema,
    ErrorDetails: ErrorDetailsSchema,
    Gender: GenderSchema,
    LegalEntityType: LegalEntityTypeSchema,
    LicenseLifecycleState: LicenseLifecycleStateSchema,
    LicenseType: LicenseTypeSchema,
    NameDirection: NameDirectionSchema,
    NamePrefix: NamePrefixSchema,
    NameType: NameTypeSchema,
    NotFound: NotFoundSchema,
    RegisteredIdentifierType: RegisteredIdentifierTypeSchema,
    ResourceId: ResourceIdSchema,
    Role: RoleSchema,
    Type: TypeSchema,
    Unauthenticated: UnauthenticatedSchema,
  })
  .get('/classifications/address-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsAddressTypesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsAddressTypesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Address Types'],
      summary: 'Retrieve a list of address types',
      operationId: 'getClassificationsAddressTypes',
    },
  })
  .get('/classifications/business-name-lifecycle-states', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsBusinessNameLifecycleStatesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsBusinessNameLifecycleStatesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Business Name Lifecycle States'],
      summary: 'Retrieve a list of business name lifecycle states',
      operationId: 'getClassificationsBusinessNameLifecycleStates',
    },
  })
  .get('/classifications/electronic-address-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsElectronicAddressTypesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsElectronicAddressTypesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Electronic Address Types'],
      summary: 'Retrieve a list of electronic address types',
      operationId: 'getClassificationsElectronicAddressTypes',
    },
  })
  .get('/classifications/genders', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsGendersHeaders,
    response: {
      200: ClassificationsModel.getClassificationsGendersResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Genders'],
      summary: 'Retrieve a list of genders',
      operationId: 'getClassificationsGenders',
    },
  })
  .get('/classifications/legal-entity-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsLegalEntityTypesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsLegalEntityTypesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Legal Entity Types'],
      summary: 'Retrieve a list of legal entity types',
      operationId: 'getClassificationsLegalEntityTypes',
    },
  })
  .get('/classifications/license-lifecycle-states', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsLicenseLifecycleStatesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsLicenseLifecycleStatesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['License Lifecycle States'],
      summary: 'Retrieve a list of license lifecycle states',
      operationId: 'getClassificationsLicenseLifecycleStates',
    },
  })
  .get('/classifications/license-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsLicenseTypesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsLicenseTypesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['License Types'],
      summary: 'Retrieve a list of license types',
      operationId: 'getClassificationsLicenseTypes',
    },
  })
  .get('/classifications/name-directions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsNameDirectionsHeaders,
    response: {
      200: ClassificationsModel.getClassificationsNameDirectionsResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Name Directions'],
      summary: 'Retrieve a list of name directions',
      operationId: 'getClassificationsNameDirections',
    },
  })
  .get('/classifications/name-prefixes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsNamePrefixesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsNamePrefixesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Name Prefixes'],
      summary: 'Retrieve a list of name prefixes',
      operationId: 'getClassificationsNamePrefixes',
    },
  })
  .get('/classifications/name-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsNameTypesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsNameTypesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Name Types'],
      summary: 'Retrieve a list of name types',
      operationId: 'getClassificationsNameTypes',
    },
  })
  .get('/classifications/registered-identifier-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsRegisteredIdentifierTypesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsRegisteredIdentifierTypesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Registered Identifier Types'],
      summary: 'Retrieve a list of registered identifier types',
      operationId: 'getClassificationsRegisteredIdentifierTypes',
    },
  })
  .get('/classifications/roles', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationsModel.getClassificationsRolesHeaders,
    response: {
      200: ClassificationsModel.getClassificationsRolesResponse200,
      401: 'Unauthenticated',
      404: 'NotFound',
    },
    detail: {
      tags: ['Roles'],
      summary: 'Retrieve a list of roles',
      operationId: 'getClassificationsRoles',
    },
  })
