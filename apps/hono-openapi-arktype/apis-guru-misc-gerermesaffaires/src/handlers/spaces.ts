import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CallForDocumentSchema,
  GuestInSpaceSchema,
  InvitationSchema,
  InvitationPersonSchema,
  LegalSchema,
  ModifyCollectSchema,
  ModifyInvitationSchema,
  AccountingResponse,
  AccountingYearResponse,
  AccountingsJournalResponse,
  BankResponse,
  BankStatementResponse,
  CollectiveDecisionResponse,
  CompanyEntityResponse,
  ContractResponse,
  ContractingPartnerResponse,
  ContractualRelationshipResponse,
  ContractualDocumentResponse,
  CorporateTaxDeclarationResponse,
  CurrentDocumentResponse,
  CustomerResponse,
  DeliveriesJournalResponse,
  DetailsResponse,
  DocumentResponse,
  DocumentDataResponse,
  DocumentSearchResponse,
  EmployeeResponse,
  ExpenseProofResponse,
  ExpenseReportResponse,
  FolderResponse,
  FollowUpResponse,
  GroupResponse,
  InsuranceResponse,
  InvoiceResponse,
  LegalEntityFollowResponse,
  LoanResponse,
  LogsResponse,
  MailingResponse,
  MessageResponse,
  NSDResponse,
  OneAccessResponse,
  OneAccessDocumentResponse,
  OneAccountingResponse,
  OneBankResponse,
  OneCompanyEntityResponse,
  OneContractualRelationshipResponse,
  OneCustomerResponse,
  OneDocumentResponse,
  OneDocumentFoldersResponse,
  OneEmployeeResponse,
  OneFolderResponse,
  OneGroupResponse,
  OneInsuranceResponse,
  OneLegalResponse,
  OneLoanResponse,
  OneMessageResponse,
  OneNSDResponse,
  OnePasswordResponse,
  OnePersonResponse,
  OneProviderResponse,
  OneSocialRegimeResponse,
  OneSpaceResponse,
  OneSpaceWithExtendResponse,
  OneSpaceWithLogoResponse,
  OtherTaxResponse,
  PasswordResponse,
  PaySlipResponse,
  PayrollResponse,
  PersonResponse,
  PersonAccessResponse,
  PortfoliosResponse,
  ProfessionalVehicleResponse,
  ProviderResponse,
  RequiredDocumentResponse,
  SearchResponse,
  SectionResponse,
  SocialContractResponse,
  SocialDeclarationResponse,
  SocialRegimeResponse,
  SpaceResponse,
  SpacesInvoicingResponse,
  StatusResponse,
  SumInvoiceResponse,
  TaxContractResponse,
  TriggersResponse,
  VATDeclarationResponse,
} from '../components'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    describeRoute({
      description: 'Returns spaces of my group',
      responses: { '200': SpaceResponse },
    }),
    validator(
      'query',
      type({
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        'RegistrationNumber?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces',
    describeRoute({
      description: 'Add a Space in my group',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of space created',
          headers: {
            Location: {
              schema: {
                description: 'path of the space created',
                example: '/spaces/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'json',
      type({
        'LegalStatut?': 'string',
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'TemplateSpaceId?': 'string',
        'Type?': "'enterprise' | 'company' | 'association'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    describeRoute({ description: 'Returns all spaces', responses: { '200': SpaceResponse } }),
    validator(
      'query',
      type({ 'Name?': 'string', 'Type?': "'private' | 'enterprise' | 'company' | 'association'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    describeRoute({ description: 'Returns a space', responses: { '200': OneSpaceResponse } }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    describeRoute({
      description: 'Delete a Space (only space not delivered to customer)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    describeRoute({
      description: 'Modify a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'TemplateSpaceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    describeRoute({
      description: 'Returns list of accounting years for the space {id}',
      responses: { '200': AccountingYearResponse },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'End?': 'string', 'EffectiveDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/accounting-year',
    describeRoute({
      description: 'Create a accounting year for the space id',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of the accounting year created',
          headers: {
            Location: {
              schema: {
                description: 'path of the accounting year created',
                example: '/spaces/P468486/accounting-year/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'NetIncome?': 'number',
        'NetPosition?': 'number',
        'Start?': 'string',
        'Tax?': 'number',
        'TaxableIncome?': 'number',
        'Turnover?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    describeRoute({
      description: 'Returns list of collective decisions for the space {id}',
      responses: { '200': CollectiveDecisionResponse },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'Date?': 'string',
        'Event?': 'string',
        'Range?': 'string',
        'HasCompanyRegistrationCertificate?': "'true' | 'false'",
        'HasStatus?': "'true' | 'false'",
        'HasSireneRegister?': "'true' | 'false'",
        'HasMinutes?': "'true' | 'false'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/collective-decision',
    describeRoute({
      description: 'Create a colletive decision for the space id',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of the collective decision created',
          headers: {
            Location: {
              schema: {
                description: 'path of the collective decision created',
                example: '/spaces/P468486/collective-decision/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'DividendDistributions?': 'number',
        'DividendDistributionsDate?': 'string',
        'Event?': type(
          "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
        ).describe(
          "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
        ),
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    describeRoute({
      description: 'Returns list of company entities',
      responses: { '200': CompanyEntityResponse },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({ 'Name?': 'string', 'LegalName?': 'string', 'RegistrationNumber?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities',
    describeRoute({
      description: 'Add a Company Entity in a Space',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of company entity created',
          headers: {
            Location: {
              schema: {
                description: 'path of the company entity created',
                example: '/spaces/P468486/company-entities/P6JFH4FGFGGz84',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'ApeCode?': 'string',
        'ArchivalDate?': 'string',
        'Comment?': 'string',
        'LegalName?': 'string',
        'LegalStatut?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': 'string',
        'VatNumber?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    describeRoute({
      description: 'Returns list of company entities even company entities archived',
      responses: { '200': CompanyEntityResponse },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'Name?': 'string', 'RegistrationNumber?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    describeRoute({
      description: 'Returns a compay entity',
      responses: { '200': OneCompanyEntityResponse },
    }),
    validator('param', type({ id: 'string', companyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    describeRoute({
      description: 'Modify a company entity',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', companyId: 'string' })),
    validator(
      'json',
      type({
        'ApeCode?': 'string',
        'ArchivalDate?': 'string',
        'Comment?': 'string',
        'LegalName?': 'string',
        'LegalStatut?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': 'string',
        'VatNumber?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    describeRoute({
      description: 'Returns all details of a company entity',
      responses: { '200': DetailsResponse },
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    describeRoute({
      description: 'Replace or Add a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    validator(
      'json',
      type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'Designation?': 'string',
        'Email?': 'string[]',
        'Phone?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    describeRoute({
      description: 'delete a contact detail for a company entity',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', personId: 'string', designation: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/documents/download',
    describeRoute({
      description: 'create an archive with documents',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(type({ 'ZipFile?': 'string' })) },
            'multipart/form-data': { schema: resolver(type({ 'ZipFile?': 'File' })) },
          },
          description: 'Zip file base64 encoded',
          headers: {
            Location: {
              schema: {
                description: 'path of the person created',
                example: '/spaces/P468486/zip/P6JFH4684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'DocumentId?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    describeRoute({
      description: 'return the access of a person in a customer contract',
      responses: { '200': PersonAccessResponse },
    }),
    validator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    describeRoute({
      description: 'Add/Modify/Delete a person in a customer contract (except manager)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    validator(
      'json',
      type({
        'Groups?':
          "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
        'IsAdmin?': 'boolean',
        'Role?': "'collaborator' | 'assistant' | 'empty'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    describeRoute({ description: 'open an access', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    describeRoute({ description: 'close an access', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ id: 'string', memberId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    describeRoute({
      description: 'invite a owner in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ folderId: 'string', personId: 'string', id: 'string' })),
    validator('json', InvitationPersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    describeRoute({ description: 'Returns list of groups', responses: { '200': GroupResponse } }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/groups',
    describeRoute({
      description: 'Add a group in a Space',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of company entity created',
          headers: {
            Location: {
              schema: {
                description: 'path of the group created',
                example: '/spaces/P468486/groups/P6JFH4FGFGGz84',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'EndDate?': 'string', 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    describeRoute({
      description: 'Returns list of groups even archived of the space',
      responses: { '200': GroupResponse },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Returns a group', responses: { '200': OneGroupResponse } }),
    validator('param', type({ id: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Modify a group', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ id: 'string', groupId: 'string' })),
    validator('json', type({ 'EndDate?': 'string', 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    describeRoute({
      description: 'delete access to a folder for a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', groupId: 'string', folderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    describeRoute({
      description: 'Add access to a folder for a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', groupId: 'string', folderId: 'string' })),
    validator('json', type({ 'Right?': "'read' | 'write'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    describeRoute({
      description: 'Delete a person of a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', groupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    describeRoute({
      description: 'Add a person to a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', groupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Returns legal information of a space (except private)',
      responses: { '200': OneLegalResponse },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Modify legal information of a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', LegalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    describeRoute({
      description: 'Returns a space with the logo',
      responses: { '200': OneSpaceWithLogoResponse },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    describeRoute({ description: 'Returns list of persons', responses: { '200': PersonResponse } }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'Function?': 'string',
        'Range?': 'string',
        'Name?': 'string',
        'Validated?': "'true' | 'false'",
        'Email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons',
    describeRoute({
      description: 'Add a Person in a Space',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of person created',
          headers: {
            Location: {
              schema: {
                description: 'path of the person created',
                example: '/spaces/P468486/persons/P6JFH4684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'ArchivalDate?': 'string',
        'Birth?': type({ 'Date?': 'number.integer', 'Place?': 'string' }),
        'Comment?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'Mobile?': 'string',
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    describeRoute({
      description: 'Returns list of persons even persons archived',
      responses: { '200': PersonResponse },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'Name?': 'string',
        'Function?': 'string',
        'Range?': 'string',
        'Validated?': "'true' | 'false'",
        'Email?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    describeRoute({
      description: 'Modify the role of a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', memberId: 'string' })),
    validator(
      'json',
      type({
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'IsAdmin?': 'boolean',
        Player: "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Returns a person', responses: { '200': OnePersonResponse } }),
    validator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'delete a person', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Modify a person', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ id: 'string', personId: 'string' })),
    validator(
      'json',
      type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'ArchivalDate?': 'string',
        'Birth?': type({ 'Date?': 'number.integer', 'Place?': 'string' }),
        'Comment?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'Mobile?': 'string',
        'Name?': 'string',
        'Sex?': "'male' | 'female'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    describeRoute({
      description: 'Returns all details of a person',
      responses: { '200': DetailsResponse },
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    describeRoute({
      description: 'Replace or Add a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    validator(
      'json',
      type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'Designation?': 'string',
        'Email?': 'string[]',
        'Phone?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    describeRoute({
      description: 'delete a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', personId: 'string', designation: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    describeRoute({
      description: 'Returns list of folders with exceptionnal access of the person personId',
      responses: { '200': FolderResponse },
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    validator('query', type({ 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    describeRoute({
      description: 'Returns list of groups of the person personId',
      responses: { '200': GroupResponse },
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    describeRoute({
      description: 'Returns list of portfolios of the person personId',
      responses: { '200': PortfoliosResponse },
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    describeRoute({
      description: 'Create a portfolio for the person personId',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of the portfolio created',
          headers: {
            Location: {
              schema: {
                description: 'path of the portfolio created',
                example: '/spaces/P468486/persons/P6JFH4FGFGGz84/portfolios/PM6965TUGA',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', personId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Designation?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    describeRoute({
      description: 'Add/Modify/Delete a person in a portfolio (except manager)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', memberId: 'string', portfolioId: 'string' })),
    validator(
      'json',
      type({
        'Apply?': 'boolean',
        'Groups?':
          "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
        'IsAdmin?': 'boolean',
        'Role?': "'collaborator' | 'assistant' | 'empty'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    describeRoute({
      description: 'Returns list of professionalvehicles for the space {id}',
      responses: { '200': ProfessionalVehicleResponse },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'Designation?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/professional-vehicles',
    describeRoute({
      description: 'Create a professional vehicle for the space',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of the professional vehicle created',
          headers: {
            Location: {
              schema: {
                description: 'path of the professional vehicle created',
                example: '/spaces/P468486/professionalvehicles/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Brand?': 'string',
        'Comment?': 'string',
        'CompanyTax?': 'boolean',
        'DateIn?': 'string',
        'DateOut?': 'string',
        'Designation?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Model?': 'string',
        'RegistrationDate?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': 'string',
        'Value?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/settings/nf203/logs',
    describeRoute({
      description: 'Returns state of activation of logs',
      responses: { '200': LogsResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    describeRoute({
      description: 'Enable/Disable logs',
      responses: { '204': { description: 'Nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'Enabled?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/status',
    describeRoute({
      description: 'Returns all status of the space',
      responses: { '200': StatusResponse },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    describeRoute({
      description: 'Replace or Add a status',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/status/:code',
    describeRoute({
      description: 'delete a status of the space',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/tax-contracts',
    describeRoute({
      description: 'Returns list of tax contracts for the space {id}',
      responses: { '200': TaxContractResponse },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/tax-contracts',
    describeRoute({
      description: 'Create a tax contract for the space',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of the tax contract created',
          headers: {
            Location: {
              schema: {
                description: 'path of the tax contract created',
                example: '/spaces/P468486/taxcontract/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/triggers',
    describeRoute({
      description: 'Returns list of triggers for the space {id}',
      responses: { '200': TriggersResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/triggers/:name',
    describeRoute({
      description: 'Creates a trigger for the space id',
      responses: { '201': { description: 'nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/triggers/:name',
    describeRoute({
      description: 'Deletes a trigger for the space id',
      responses: { '204': { description: 'nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    describeRoute({
      description: 'Delete a common folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    describeRoute({
      description: 'Modify a common folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    describeRoute({
      description: 'Returns folder of the company entity',
      responses: { '200': FolderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers',
    describeRoute({
      description: 'Returns folder with Id and customer data',
      responses: { '200': CustomerResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    describeRoute({
      description: 'Returns folder with Id and customer data (even archived)',
      responses: { '200': CustomerResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': DocumentSearchResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'FullText?': 'string', 'Range?': 'string', 'Class?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    describeRoute({ description: 'modify a doc', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ spaceId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    describeRoute({
      description: 'read the data of a document',
      responses: { '200': DocumentDataResponse },
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    describeRoute({
      description: 'Add a data to a document',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    describeRoute({
      description: 'Returns versions of the document',
      responses: { '200': OneDocumentFoldersResponse },
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    describeRoute({
      description: 'send by mail a document',
      responses: { '200': MailingResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'Name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    describeRoute({
      description: 'returns the number of pages and the price of the pdf to send by mail',
      responses: { '200': MailingResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    describeRoute({
      description: 'Returns versions of the document',
      responses: { '200': DocumentResponse },
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    describeRoute({
      description: 'Add a version to a document and set it as current',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Title?': 'string',
      }),
    ),
    validator(
      'form',
      type({
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    describeRoute({
      description: 'Returns current version of the document',
      responses: { '200': CurrentDocumentResponse },
    }),
    validator('param', type({ documentId: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    describeRoute({
      description: 'Returns accesses of one document',
      responses: { '200': OneAccessDocumentResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    describeRoute({
      description: 'Returns the document with the accounting property',
      responses: { '200': OneAccountingResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    describeRoute({
      description: 'Returns content of one document',
      responses: { '200': OneDocumentResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees',
    describeRoute({
      description: 'Returns folders with Id and employee data',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator(
      'query',
      type({
        'SSNumber?': 'string',
        'EmployeeNumber?': 'string',
        'WithContractingPartner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    describeRoute({
      description: 'Returns folders with Id and employee data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator(
      'query',
      type({
        'SSNumber?': 'string',
        'EmployeeNumber?': 'string',
        'WithContractingPartner?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    describeRoute({
      description: 'Returns folders with Id and employer data',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    describeRoute({
      description: 'Returns folders with Id and employer data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/extend',
    describeRoute({
      description: 'read the data of a space',
      responses: { '200': OneSpaceWithExtendResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/extend',
    describeRoute({
      description: 'Add a data to a space',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    describeRoute({
      description: 'Returns folders of the space',
      responses: { '200': FolderResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator(
      'query',
      type({
        'Name?': 'string',
        'Keywords?': 'string',
        'RootFolders?': "'all'",
        'Range?': 'string',
        'Class?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    describeRoute({
      description: 'Returns folders of the space (even archived)',
      responses: { '200': FolderResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator(
      'query',
      type({ 'Name?': 'string', 'Range?': 'string', 'Keywords?': 'string', 'Class?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    describeRoute({
      description: 'delete a bank statement',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    describeRoute({
      description: 'modify a bank statement',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({ 'Balance?': 'number', 'Number?': 'number', 'StatementDate?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    describeRoute({
      description: 'delete a contractual document',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    describeRoute({
      description: 'modify a contractual document',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Amount?': 'string',
        'Designation?': 'string',
        'Reference?': 'string',
        'StartDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    describeRoute({
      description: 'delete a corporate tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    describeRoute({
      description: 'modify a coporate tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    describeRoute({
      description: 'delete an expense proof',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    describeRoute({
      description: 'modify an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
        'ArchivalDate?': 'string',
        'BeforeVAT?': 'number',
        'ExpenseDate?': 'string',
        'ExpenseReportId?': 'string',
        'Provider?': 'string',
        'Reason?': 'string',
        'Status?': "'R' | 'V' | 'W'",
        'VAT?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    describeRoute({
      description: 'delete an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    describeRoute({
      description: 'modify an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'BeforeVAT?': 'number',
        'ExpenseDate?': 'string',
        'InclVAT?': 'number',
        'ProcessingDate?': 'string',
        'VAT?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({
      description: 'delete an invoice document',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({ description: 'modify a invoice', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'BeforeVAT?': 'number',
        'DueDate?': 'string',
        'InclVAT?': 'number',
        'InvoiceDate?': 'string',
        'Number?': 'string',
        'PaymentDate?': 'string',
        'Type?':
          "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
        'VAT?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    describeRoute({
      description: 'get a nominative social declaration',
      responses: { '200': OneNSDResponse },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    describeRoute({
      description: 'delete a tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    describeRoute({
      description: 'modify an other tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Reference?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'delete a payroll', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'modify a payroll', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Begin?': 'string',
        'EmployeeContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'EmployerContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'End?': 'string',
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    describeRoute({
      description: 'recalculate a payroll',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of the payroll generated',
        },
        '204': { description: 'OK' },
      },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'delete a payslip', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'modify a payslip', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Begin?': 'string',
        'EmployeeContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'EmployerContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'End?': 'string',
        'FixedGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'VariableGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    describeRoute({
      description: 'delete a social contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    describeRoute({
      description: 'modify a social contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'ContractDate?': 'string',
        'ContractDuration?': 'string',
        'ContractualChange?': 'string',
        'Position?': 'string',
        'WageDevelopments?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    describeRoute({
      description: 'delete a social declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    describeRoute({
      description: 'modify a social declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    describeRoute({
      description: 'delete a VAT declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    describeRoute({
      description: 'modify a vat declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', folderId: 'string', documentId: 'string' })),
    validator(
      'json',
      type({
        'Begin?': 'string',
        'CollectedVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeductibleVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'End?': 'string',
        'ExemptTurnover?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Number?': 'string',
        'PayableVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxableTurnover?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    describeRoute({
      description: 'Returns folder with Id',
      responses: { '200': OneFolderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    describeRoute({
      description: 'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    describeRoute({
      description: 'delete an AccountingYear',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and AccountingYear data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'NetIncome?': 'number',
        'NetPosition?': 'number',
        'Start?': 'string',
        'Tax?': 'number',
        'TaxableIncome?': 'number',
        'Turnover?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    describeRoute({
      description:
        'Returns accountings documents of the folder (results and taxation or accountingyear)',
      responses: { '200': AccountingResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'Title?': 'string',
        'Workbook?': 'string',
        'Class?': 'string',
        'AccountedOn?': 'string',
        'WithFolders?': 'string',
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    describeRoute({
      description: 'journal of accountings document delivered to a customer',
      responses: { '200': AccountingsJournalResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'DeliveryDate?': 'string',
        'AccountingDate?': 'string',
        'Number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Workbook?': 'string',
        'YearMonth?': 'string',
        'Class?': 'string',
        'Code?': 'string',
        'TargetFolderName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description: 'Returns folder with Id and bank data',
      responses: { '200': OneBankResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'ContractReference?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    describeRoute({
      description: 'Returns bank statements of the folder bank',
      responses: { '200': BankStatementResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Number?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    describeRoute({
      description: 'Add a bank statement in a folder bank',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/bankstatements/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Balance?': 'number',
          'DocumentId?': 'string',
          'Number?': 'number',
          'StatementDate?': 'string',
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Balance?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Number?': 'number',
          'StatementDate?': 'string',
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Balance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'StatementDate?': 'string',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'DividendDistributions?': 'number',
        'DividendDistributionsDate?': 'string',
        'Event?': type(
          "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
        ).describe(
          "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
        ),
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    describeRoute({
      description: 'Returns common folders of a folder',
      responses: { '200': FolderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Name?': 'string', 'Keywords?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    describeRoute({
      description: 'Add a common folder in another folder',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: 'spaces/P464864/folders/PFJOJAF14546/common-folders/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Name?': 'string',
        'Rights?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    describeRoute({
      description: 'Returns common folders (even archived) of a folder',
      responses: { '200': FolderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Name?': 'string', 'Keywords?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    describeRoute({
      description: 'Returns all contracting partners of a contract',
      responses: { '200': ContractingPartnerResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    describeRoute({
      description: 'Returns collector space of a contract',
      responses: { '200': ContractingPartnerResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': ContractualDocumentResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/contractual-documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Amount?': 'string',
          'Designation?': 'string',
          'DocumentId?': 'string',
          'Reference?': 'string',
          'StartDate?': 'string',
          'Type?':
            "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': 'string',
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Designation?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Reference?': 'string',
          'StartDate?': 'string',
          'Title?': 'string',
          'Type?':
            "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Amount?': 'string',
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Designation?': 'string',
        'File?': 'File',
        'Reference?': 'string',
        'StartDate?': 'string',
        'Title?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    describeRoute({
      description: 'Returns folder with Id and contractual-relationship data',
      responses: { '200': OneContractualRelationshipResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    describeRoute({
      description: 'Returns corporate tax declarations',
      responses: { '200': CorporateTaxDeclarationResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    describeRoute({
      description: 'Add a corporate tax declaration',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/coporatetaxdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'DeclarationDate?': 'string',
          'DocumentId?': 'string',
          'Order?':
            "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DeclarationDate?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Order?':
            "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'DeclarationDate?': 'string',
        'File?': 'File',
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
        'Rate?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'TaxBase?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description: 'Returns folder with Id and customer data',
      responses: { '200': OneCustomerResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description: 'delete a customer',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Customer data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'CustomerNumber?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'KeepOld?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'PortfolioId?': 'string',
        'SecondaryPortfolioId?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    describeRoute({
      description: 'journal of documents delivered to a customer',
      responses: { '200': DeliveriesJournalResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'DeliveryDate?': 'string',
        'AccountingDate?': 'string',
        'Number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Class?': 'string',
        'TargetFolderName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': DocumentResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'Date?': 'string',
        'Title?': 'string',
        'FolderDate?': 'string',
        'Class?': 'string',
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(type({ 'DocumentId?': 'string' })).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    describeRoute({
      description: 'Detach a doc of a folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', documentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description: 'Returns folder with Id and employee data',
      responses: { '200': OneEmployeeResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'ContractType?': 'string',
        'EmployeeNumber?': 'string',
        'End?': 'string',
        'Function?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'PostalMail?': 'boolean',
        'SSNumber?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    describeRoute({
      description: 'Returns expense proofs of the folder (social, followup or exchange)',
      responses: { '200': ExpenseProofResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'Status?': "'R' | 'W' | 'V'",
        'NoExpenseReport?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    describeRoute({
      description: 'Add a expense proof in a folder followup or exchange',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of expense proof created',
          headers: {
            Location: {
              schema: {
                description: 'path of the expense proof created',
                example: '/folders/PFJOJAF14546/expenseproofs/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
          'ArchivalDate?': 'string',
          'BeforeVAT?': 'number',
          'DocumentId?': 'string',
          'ExpenseDate?': 'string',
          'ExpenseReportId?': 'string',
          'Provider?': 'string',
          'Reason?': 'string',
          'Status?': "'R' | 'V' | 'W'",
          'VAT?': 'number',
        }),
      ).or(
        type({
          'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'ArchivalDate?': 'string',
          'Author?': 'string',
          'BeforeVAT?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'ExpenseDate?': 'string',
          'ExpenseReportId?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Provider?': 'string',
          'Reason?': 'string',
          'Status?': "'R' | 'V' | 'W'",
          'Title?': 'string',
          'VAT?': 'number',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'ArchivalDate?': 'string',
        'Author?': 'string',
        'BeforeVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'ExpenseDate?': 'string',
        'ExpenseReportId?': 'string',
        'File?': 'File',
        'Provider?': 'string',
        'Reason?': 'string',
        'Status?': "'R' | 'V' | 'W'",
        'Title?': 'string',
        'VAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports',
    describeRoute({
      description: 'Returns expense reports of the folder (social or followup)',
      responses: { '200': ExpenseReportResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'Date?': 'string',
        'FolderDate?': 'string',
        'WithExtend?': "'true' | 'false'",
        'Range?': 'string',
        'ProcessingDate?': 'string',
        'ExpenseDate?': 'unknown',
        'SortOrder?': "'asc' | 'desc'",
        'SortName?': "'ExpenseDate' | 'InclVAT' | 'Title'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-reports',
    describeRoute({
      description: 'Add a expense report in a folder followup',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of expense report created',
          headers: {
            Location: {
              schema: {
                description: 'path of the expense report created',
                example: '/folders/PFJOJAF14546/expensereports/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'BeforeVAT?': 'number',
          'Date?': 'string',
          'DocumentId?': 'string',
          'ExpenseDate?': 'string',
          'InclVAT?': 'number',
          'ProcessingDate?': 'string',
          'VAT?': 'number',
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'BeforeVAT?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'ExpenseDate?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'InclVAT?': 'number',
          'ProcessingDate?': 'string',
          'Title?': 'string',
          'VAT?': 'number',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'BeforeVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'ExpenseDate?': 'string',
        'File?': 'File',
        'InclVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ProcessingDate?': 'string',
        'Title?': 'string',
        'VAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports/:expenseReportId/expense-proofs',
    describeRoute({
      description: 'Returns expense proofs linked to the expenseReportId',
      responses: { '200': ExpenseProofResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', expenseReportId: 'string' })),
    validator(
      'query',
      type({ 'Date?': 'string', 'Status?': "'R' | 'W' | 'V'", 'FolderDate?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description: 'Returns folder with Id and insurance data',
      responses: { '200': OneInsuranceResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'CustomerNumber?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'PolicyNumber?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    describeRoute({
      description:
        'Returns invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      responses: { '200': InvoiceResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'Title?': 'string',
        'Date?': 'string',
        'Number?': 'string',
        'InclVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'BeforeVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'DueDate?': 'string',
        'PaymentDate?': 'string',
        'InvoiceDate?': 'string',
        'FolderDate?': 'string',
        'AccountedOn?': 'string',
        'WithExtend?': 'string',
        'Extend?': 'string',
        'Range?': 'string',
        'SortOrder?': "'asc' | 'desc'",
        'SortName?':
          "'DueDate' | 'PaymentDate' | 'InvoiceDate' | 'InclVAT' | 'Contracting' | 'Title'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/invoices',
    describeRoute({
      description: 'Add a invoice in a folder of a customer or a provider',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of invoice created',
          headers: {
            Location: {
              schema: {
                description: 'path of the invoice created',
                example: '/folders/PFJOJAF14546/invoices/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'BeforeVAT?': 'number',
          'Date?': 'string',
          'DocumentId?': 'string',
          'DueDate?': 'string',
          'InclVAT?': 'number',
          'InvoiceDate?': 'string',
          'Number?': 'string',
          'PaymentDate?': 'string',
          'Type?':
            "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
          'VAT?': 'number',
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'BeforeVAT?': 'number',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DueDate?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'InclVAT?': 'number',
          'InvoiceDate?': 'string',
          'Number?': 'string',
          'PaymentDate?': 'string',
          'Title?': 'string',
          'Type?':
            "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
          'VAT?': 'number',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'BeforeVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'DueDate?': 'string',
        'File?': 'File',
        'InclVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'InvoiceDate?': 'string',
        'Number?': 'string',
        'PaymentDate?': 'string',
        'Title?': 'string',
        'Type?':
          "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
        'VAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/legal-entity',
    describeRoute({
      description: 'Returns legal entity of a follow up folder',
      responses: { '200': LegalEntityFollowResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description: 'Returns folder with Id and loan data',
      responses: { '200': OneLoanResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Category?':
          "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
        'Comment?': 'string',
        'Designation?': 'string',
        'DueAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'MonthsNumber?': 'number',
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Start?': 'string',
        'TotalCost?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    describeRoute({
      description: 'Returns messages of the folder',
      responses: { '200': MessageResponse },
    }),
    validator('param', type({ spaceId: 'string', id: 'string' })),
    validator('query', type({ 'Text?': 'string', 'Range?': 'string', 'MessageDate?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    describeRoute({
      description: 'Write a message in the journal of a folder',
      responses: { '200': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'Level?': "'confidential' | 'regular'",
        'MessageDate?': 'string',
        'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
        'Text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({
      description: 'Returns message with Id',
      responses: { '200': OneMessageResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', messageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({ description: 'Modify a Message', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ id: 'string', spaceId: 'string', messageId: 'string' })),
    validator(
      'json',
      type({
        'Level?': "'confidential' | 'regular'",
        'MessageDate?': 'string',
        'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
        'Text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    describeRoute({
      description: 'Returns nominative social declarations of the folder social',
      responses: { '200': NSDResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    describeRoute({
      description: 'Returns other taxes declarations',
      responses: { '200': OtherTaxResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    describeRoute({
      description: 'Add a tax declaration',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/othertaxes/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'DeclarationDate?': 'string',
          'DocumentId?': 'string',
          'Reference?': 'string',
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DeclarationDate?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Reference?': 'string',
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'DeclarationDate?': 'string',
        'File?': 'File',
        'Reference?': 'string',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    describeRoute({
      description: 'Returns identifiers/passwords of the folder',
      responses: { '200': PasswordResponse },
    }),
    validator('param', type({ spaceId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    describeRoute({
      description: 'Write a identifier/password in aa folder',
      responses: { '200': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'Comment?': 'string',
        'Designation?': 'string',
        'Ident?': 'string',
        'Link?': 'string',
        'Password?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'Returns password with Id',
      responses: { '200': OnePasswordResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', passwordId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'delete a password',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', passwordId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'Modify a Password',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', passwordId: 'string' })),
    validator(
      'json',
      type({
        'Comment?': 'string',
        'Designation?': 'string',
        'Ident?': 'string',
        'Link?': 'string',
        'Password?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    describeRoute({
      description: 'Returns payrolls of the folder social',
      responses: { '200': PayrollResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({ 'Date?': 'string', 'Begin?': 'string', 'End?': 'string', 'Range?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    describeRoute({
      description: 'Add a payroll in a folder social',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/payrolls/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Begin?': 'string',
          'DocumentId?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Begin?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Title?': 'string',
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Begin?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'EmployeeContributions?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'EmployerContributions?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'End?': 'string',
        'File?': 'File',
        'NetAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Title?': 'string',
        'TotalGrossAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    describeRoute({
      description: 'Add a nominative social declaration in a folder social',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example:
                  '/folders/PFJOJAF14546/payrolls/P48548FDAF/nominativesocialdeclaration/PFJAIFJ',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string', payrollId: 'string' })),
    validator(
      'json',
      type(type({ 'DocumentId?': 'string' })).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    describeRoute({
      description: 'delete a nominative social declaration in a folder social',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string', payrollId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    describeRoute({
      description: 'Returns payslips of the folder employee',
      responses: { '200': PaySlipResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    describeRoute({
      description: 'Add a payslip in a folder employee',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/payslips/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Begin?': 'string',
          'DocumentId?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'FixedGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'VariableGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Begin?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'EmployeeContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'EmployerContributions?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'FixedGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'NetAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Title?': 'string',
          'TotalGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'VariableGrossAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Begin?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'EmployeeContributions?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'EmployerContributions?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'End?': 'string',
        'File?': 'File',
        'FixedGrossAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'NetAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Title?': 'string',
        'TotalGrossAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Vacation?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'VariableGrossAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/portfolio/:portfolioId',
    describeRoute({
      description: 'delete a secondary portfolio of a customer contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', portfolioId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    describeRoute({
      description: 'delete a Professional Vehicle',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Professional Vehicle data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Brand?': 'string',
        'Comment?': 'string',
        'CompanyTax?': 'boolean',
        'DateIn?': 'string',
        'DateOut?': 'string',
        'Designation?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Model?': 'string',
        'RegistrationDate?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': 'string',
        'Value?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description: 'Returns folder with Id and provider data',
      responses: { '200': OneProviderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description: 'delete a provider',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Provider data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'ProviderNumber?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    describeRoute({
      description: 'list of the required documents for a person',
      responses: { '200': RequiredDocumentResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    describeRoute({
      description: 'Add a required document to a line',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string', requireddocumentid: 'string' })),
    validator(
      'json',
      type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) }),
    ),
    validator('form', type({ 'File?': 'File', 'Name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    describeRoute({
      description: 'Modify the status of a requireddocument',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', requireddocumentid: 'string' })),
    validator('json', type({ 'Status?': "'waiting' | 'ended' | 'validated'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid/documents/:documentId',
    describeRoute({
      description: 'delete a document from a required document',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      type({ id: 'string', spaceId: 'string', requireddocumentid: 'string', documentId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    describeRoute({
      description: 'Returns sections of the folder',
      responses: { '200': SectionResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    describeRoute({
      description: 'Returns social contracts of the folder employee',
      responses: { '200': SocialContractResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    describeRoute({
      description: 'Add a social contract in a folder employee',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/socialcontracts/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'ContractDate?': 'string',
          'ContractDuration?': 'string',
          'ContractualChange?': 'string',
          'DocumentId?': 'string',
          'Position?': 'string',
          'WageDevelopments?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'ContractDate?': 'string',
          'ContractDuration?': 'string',
          'ContractualChange?': 'string',
          'Date?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Position?': 'string',
          'Title?': 'string',
          'WageDevelopments?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'ContractDate?': 'string',
        'ContractDuration?': 'string',
        'ContractualChange?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Position?': 'string',
        'Title?': 'string',
        'WageDevelopments?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-declarations',
    describeRoute({
      description: 'Returns social declarations',
      responses: { '200': SocialDeclarationResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    describeRoute({
      description: 'Add a social declaration',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/socialdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'DeclarationDate?': 'string',
          'DocumentId?': 'string',
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DeclarationDate?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'DeclarationDate?': 'string',
        'File?': 'File',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description: 'Returns folder with Id and social regime data',
      responses: { '200': OneSocialRegimeResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description: 'delete a social regime',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Social Regime data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
        'Start?': 'string',
        'Type?': "'mandatory' | 'optional' | 'null'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    describeRoute({
      description:
        'Returns sum of invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      responses: { '200': SumInvoiceResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'query',
      type({
        'Number?': 'string',
        'InclVat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'BeforeVAT?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'DueDate?': 'string',
        'PaymentDate?': 'string',
        'InvoiceDate?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and tax contract data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Tax Contract data',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'ArchivalDate?': 'string',
        'Comment?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    describeRoute({
      description: 'Returns vat declarations',
      responses: { '200': VATDeclarationResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string', 'Range?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    describeRoute({
      description: 'Add a vat declaration',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/vatdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type(
        type({
          'Begin?': 'string',
          'CollectedVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'CreditVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'DeductibleVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'DocumentId?': 'string',
          'End?': 'string',
          'ExemptTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Number?': 'string',
          'PayableVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TaxableTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      ).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Begin?': 'string',
          'Code?': 'string',
          'CollectedVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Comment?': 'string',
          'CreditVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Date?': 'string',
          'DeductibleVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'ExemptTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Number?': 'string',
          'PayableVAT?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'TaxableTurnover?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Begin?': 'string',
        'Code?': 'string',
        'CollectedVAT?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Comment?': 'string',
        'CreditVAT?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Date?': 'string',
        'DeductibleVAT?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'End?': 'string',
        'ExemptTurnover?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'File?': 'File',
        'Number?': 'string',
        'PayableVAT?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'TaxableTurnover?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'Returns document of documentClass (without specific data) of the folder',
      responses: { '200': DocumentResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', documentClass: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string', documentClass: 'string' })),
    validator(
      'json',
      type(type({ 'DocumentId?': 'string' })).or(
        type({
          'Accounting?': type({
            'AccountedOn?': 'string',
            'Workbook?':
              "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
            'YearMonth?': 'string',
          }),
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Title?': 'string',
        }),
      ),
    ),
    validator(
      'form',
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'File?': 'File',
        'Title?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'delete a class document',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', type({ spaceId: 'string', id: 'string', documentClass: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    describeRoute({
      description: 'Returns list of bank folders for a legal-entity',
      responses: { '200': BankResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    describeRoute({
      description: 'Add a folder for a bank',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'ContractReference?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    describeRoute({
      description: 'Returns folder of the banks even archived',
      responses: { '200': BankResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    describeRoute({
      description: 'Returns all contract folders of the legal entity',
      responses: { '200': ContractResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    describeRoute({
      description: 'Returns folder of the others contract with legal entity',
      responses: { '200': ContractualRelationshipResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    describeRoute({
      description: 'Returns folder of the others contract with legal entity (even archived)',
      responses: { '200': ContractualRelationshipResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    describeRoute({
      description: 'Returns folder of the customer',
      responses: { '200': CustomerResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    describeRoute({
      description: 'Add a folder for a customer',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'CustomerNumber?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'PortfolioId?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    describeRoute({
      description: 'Returns folder of the customers (even archived)',
      responses: { '200': CustomerResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    describeRoute({
      description: 'Returns list of insurance folders for a legal-entity',
      responses: { '200': InsuranceResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    describeRoute({
      description: 'Add a folder for a insurance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'CustomerNumber?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'PolicyNumber?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    describeRoute({
      description: 'Returns folder of the insurances even archived',
      responses: { '200': InsuranceResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    describeRoute({
      description: 'Returns folder of the loan',
      responses: { '200': LoanResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    describeRoute({
      description: 'Add a folder for a loan',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Category?':
          "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
        'Comment?': 'string',
        'Designation?': 'string',
        'DueAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'MonthsNumber?': 'number',
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'Start?': 'string',
        'TotalCost?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    describeRoute({
      description: 'Returns folder of the loans even archived',
      responses: { '200': LoanResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    describeRoute({
      description: 'Returns list of providers folders for a legal-entity',
      responses: { '200': ProviderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    describeRoute({
      description: 'Add a folder for a provider',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'ProviderNumber?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    describeRoute({
      description: 'Returns folder of the providers even archived',
      responses: { '200': ProviderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    describeRoute({
      description: 'Returns list of social regimes folders for a legal-entity',
      responses: { '200': SocialRegimeResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    describeRoute({
      description: 'Add a folder for a social regime',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'Designation?': 'string',
        'End?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
        'Start?': 'string',
        'Type?': "'mandatory' | 'optional' | 'null'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    describeRoute({
      description: 'Returns folder of the social regimes even archived',
      responses: { '200': SocialRegimeResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans',
    describeRoute({
      description: 'Returns list of all loan folders of the space',
      responses: { '200': LoanResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    describeRoute({
      description: 'Returns list of all loan folders even archived of the space',
      responses: { '200': LoanResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    describeRoute({
      description: 'invite a person to collect documents',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of the folder of the person invited',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder of the person',
                example: '/persons/PFJOFJOAJHZ4546',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('json', CallForDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    describeRoute({
      description: 'modify the invitation of a person to collect documents',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('json', ModifyCollectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    describeRoute({
      description: 'Returns folder of the employee',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    describeRoute({
      description: 'Add a folder for a employee',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'About?': 'string',
        'Comment?': 'string',
        'ContractType?': 'string',
        'EmployeeNumber?': 'string',
        'End?': 'string',
        'Function?': 'string',
        'Home?': 'boolean',
        'Keywords?': 'string[]',
        'Level?': "'confidential' | 'regular' | 'public'",
        'PostalMail?': 'boolean',
        'SSNumber?': 'string',
        'Start?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    describeRoute({
      description: 'Returns folder of all employees (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    describeRoute({
      description: 'Returns folder exchange of the person',
      responses: { '200': OneFolderResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    describeRoute({
      description: 'Returns folder of the person',
      responses: { '200': FollowUpResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'invite a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('json', GuestInSpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'delete the invitation of a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'invite a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator('json', ModifyInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'Returns invitation of a person',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(InvitationSchema) } },
          description: 'Automatically created',
        },
      },
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'create an invitation in a space for a person',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of invitation created',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'EmployeeAccess?': 'boolean',
        'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
        'GroupIds?': 'string[]',
        'IsAdmin?': 'boolean',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'delete the invitation of a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'modify an invitation',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'EmployeeAccess?': 'boolean',
        'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
        'GroupIds?': 'string[]',
        'IsAdmin?': 'boolean',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    describeRoute({
      description: 'send the invitation of a person in a space',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(type({ 'Id?': 'string' })) } },
          description: 'Id of document created',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', type({ id: 'string', invitationId: 'string', spaceId: 'string' })),
    validator(
      'json',
      type({
        'Contact?': 'string',
        'Message?': 'string',
        'Signature?': 'string',
        'Subject?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({
      description: 'Returns folderId with the access of the person',
      responses: { '200': OneAccessResponse },
    }),
    validator('param', type({ id: 'string', spaceId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({ description: 'Modify an access', responses: { '204': { description: 'OK' } } }),
    validator('param', type({ id: 'string', spaceId: 'string', memberId: 'string' })),
    validator(
      'json',
      type(type({ 'Right?': "'write' | 'read' | 'none'" })).and(
        type({
          'About?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    describeRoute({
      description: 'Returns folder with Id and provider data',
      responses: { '200': ProviderResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    describeRoute({
      description: 'Returns folder with Id and provider data (even archived)',
      responses: { '200': ProviderResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    describeRoute({
      description: 'Research text inside documents, folders or messages',
      responses: { '200': SearchResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator(
      'query',
      type({
        'Query?': 'string',
        'Range?': 'string',
        'QueryContext?': type({
          'Class?': "'Folder' | 'Document' | 'Message'",
          'Filters?': type({
            'DocumentClass?': 'string',
            'ExcludedFolders?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            'IncludedFolders?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes',
    describeRoute({
      description: 'Returns folder with Id and social regime data',
      responses: { '200': SocialRegimeResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    describeRoute({
      description: 'Returns folder with Id and social regime data (even archived)',
      responses: { '200': SocialRegimeResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'WithContractingPartner?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    describeRoute({
      description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
      responses: { '200': SpacesInvoicingResponse },
    }),
    validator('param', type({ spaceId: 'string' })),
    validator('query', type({ 'Date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
